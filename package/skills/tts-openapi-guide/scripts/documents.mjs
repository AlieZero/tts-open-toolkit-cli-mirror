#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptPath = fileURLToPath(import.meta.url);
const skillRoot = path.resolve(path.dirname(scriptPath), '..');
const defaultApiDocumentsPath = path.join(skillRoot, 'references', 'oas', 'documents.json');
const defaultWebhookDocumentsPath = path.join(skillRoot, 'references', 'webhooks', 'documents.json');
const defaultDetailUrl = 'https://partner.tiktokshop.com/api/v1/document/detail';
const defaultWorkspaceId = '3';
const defaultAid = '359713';
const defaultLocale = 'en-US';
const defaultTimeoutMs = 30000;

if (isMain()) {
  try {
    await runCli(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

async function runCli(tokens) {
  const { command, args, options } = parseArgs(tokens);
  if (command === 'search') {
    const results = await searchDocuments(args.query, options);
    if (options.json) {
      console.log(JSON.stringify(results, null, 2));
    } else {
      printSearchResults(results);
    }
    return;
  }
  if (command === 'download') {
    const result = await downloadDocument(args.documentPath, options);
    if (options.json) {
      console.log(JSON.stringify(result, null, 2));
    } else if (!options.output) {
      process.stdout.write(result.content);
    }
    return;
  }
  if (command === 'help' || !command) {
    printHelp();
    return;
  }
  throw new Error(`unknown command: ${command}`);
}

export async function searchDocuments(query, options = {}) {
  const results = { api: [], webhooks: [] };
  const q = String(query ?? '').toLowerCase().trim();
  if (!q) return results;

  const apiIndex = options.apiIndex ?? await loadJson(defaultApiDocumentsPath).catch(() => null);
  if (apiIndex) {
    const all = [
      ...(apiIndex.matched_documents ?? []),
      ...(apiIndex.unmatched_documents ?? []),
      ...(apiIndex.oas_operations_without_document_list ?? []),
    ];
    results.api = all.filter((doc) => matchesQuery(doc, q)).sort((a, b) => a.path.localeCompare(b.path));
  }

  const webhookIndex = options.webhookIndex ?? await loadJson(defaultWebhookDocumentsPath).catch(() => null);
  if (webhookIndex) {
    const all = [...(webhookIndex.matched_webhooks ?? []), ...(webhookIndex.missing_webhooks ?? [])];
    results.webhooks = all.filter((doc) => matchesQuery(doc, q)).sort((a, b) => a.event_type - b.event_type);
  }

  return results;
}

function matchesQuery(doc, q) {
  const fields = [
    doc.title,
    doc.method,
    doc.path,
    doc.document_path,
    doc.name,
    doc.event_type != null ? String(doc.event_type) : '',
  ].filter(Boolean);
  if (doc.method && doc.path) {
    fields.push(`${doc.method} ${doc.path}`);
  }
  return fields.some((field) => String(field).toLowerCase().includes(q));
}

export async function downloadDocument(documentPath, options = {}) {
  if (options.output) {
    const outputPath = path.resolve(options.output);
    const exists = await fs.access(outputPath).then(() => true).catch(() => false);
    if (exists && !options.force) {
      throw new Error(`output file already exists: ${outputPath} (pass --force to overwrite)`);
    }
  }

  const url = new URL(options.detailUrl ?? defaultDetailUrl);
  // The detail API's document_id query parameter accepts the document_path
  // slug; verified live 2026-08-17 (HTTP 200/code 0). Do not switch it to the
  // numeric document_id object.
  url.searchParams.set('document_id', documentPath);
  url.searchParams.set('workspace_id', options.workspaceId ?? defaultWorkspaceId);
  url.searchParams.set('aid', options.aid ?? defaultAid);
  url.searchParams.set('locale', options.locale ?? defaultLocale);

  const timeoutMs = options.timeoutMs ?? defaultTimeoutMs;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  let response;
  let text;
  try {
    response = await fetch(url, { signal: controller.signal });
    text = await response.text();
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error(`detail request timed out after ${timeoutMs}ms`);
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
  if (!response.ok) {
    throw new Error(`detail request failed: HTTP ${response.status} ${response.statusText}`);
  }
  const contentType = response.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    throw new Error(`detail response has unsupported content type: ${contentType || '(missing)'}`);
  }
  let payload;
  try {
    payload = JSON.parse(text);
  } catch {
    throw new Error('detail response is not valid JSON');
  }
  if (payload?.code !== 0) {
    throw new Error(`detail request failed: code=${payload?.code}, message=${payload?.message ?? ''}`);
  }
  const content = payload?.data?.content;
  if (typeof content !== 'string' || !content) {
    throw new Error('detail response missing data.content string');
  }

  const result = {
    document_path: documentPath,
    title: payload?.data?.title ?? '',
    update_time: String(payload?.data?.update_time ?? ''),
    content,
    bytes: Buffer.byteLength(content, 'utf8'),
  };

  if (options.output) {
    const outputPath = path.resolve(options.output);
    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, content, 'utf8');
    result.output = outputPath;
  }

  return result;
}

export function formatSearchResults(results) {
  const lines = [];
  if (results.api.length > 0) {
    lines.push(`API documents (${results.api.length}):`);
    for (const doc of results.api) {
      const title = doc.title ? ` - ${doc.title}` : '';
      const documentRef = doc.document_path ? ` (${doc.document_path})` : ' (no official doc)';
      lines.push(`  ${doc.method?.toUpperCase() ?? ''} ${doc.path}${title}${documentRef}`);
    }
  }
  if (results.webhooks.length > 0) {
    lines.push(`Webhook documents (${results.webhooks.length}):`);
    for (const doc of results.webhooks) {
      lines.push(`  type ${doc.event_type} - ${doc.name ?? doc.title} (${doc.document_path ?? 'no official doc'})`);
    }
  }
  if (lines.length === 0) {
    lines.push('No matching documents found.');
  }
  return `${lines.join('\n')}\n`;
}

function printSearchResults(results) {
  process.stdout.write(formatSearchResults(results));
}

function printHelp() {
  console.log(`Usage:
  node documents.mjs search <query> [--json]
  node documents.mjs download <document_path> [--output <file>] [--force] [--json]

Commands:
  search    Search bundled API and webhook document indexes by title, method/path, document_path, or event_type.
  download  Download the Markdown content of an official document by document_path.

Options:
  --json        Output results as JSON.
  --output      Write downloaded Markdown to this file instead of stdout.
  --force       Overwrite the output file if it already exists.
  --detail-url  Override the document detail API URL.
  --locale      Override the locale (default: en-US).
  --timeout-ms  Override the download timeout in milliseconds (default: 30000).
`);
}

async function loadJson(filePath) {
  return JSON.parse(await fs.readFile(filePath, 'utf8'));
}

function parseArgs(tokens) {
  const options = {};
  let command = null;
  const args = {};
  let positional = [];

  for (let index = 0; index < tokens.length; index += 1) {
    const token = tokens[index];
    if (token === '--json') {
      options.json = true;
    } else if (token === '--force') {
      options.force = true;
    } else if (token === '--output') {
      options.output = requireValue(tokens, ++index, token);
    } else if (token === '--detail-url') {
      options.detailUrl = requireValue(tokens, ++index, token);
    } else if (token === '--locale') {
      options.locale = requireValue(tokens, ++index, token);
    } else if (token === '--timeout-ms') {
      options.timeoutMs = parsePositiveInteger(requireValue(tokens, ++index, token), token);
    } else if (token.startsWith('--')) {
      throw new Error(`unknown option: ${token}`);
    } else if (!command) {
      command = token;
    } else {
      positional.push(token);
    }
  }

  if (command === 'search') {
    args.query = positional.join(' ');
  } else if (command === 'download') {
    args.documentPath = positional[0];
    if (!args.documentPath) {
      throw new Error('download requires a document_path argument');
    }
  }

  return { command, args, options };
}

function requireValue(tokens, index, option) {
  const value = tokens[index];
  if (!value) {
    throw new Error(`missing value for ${option}`);
  }
  return value;
}

function parsePositiveInteger(rawValue, option) {
  const value = Number.parseInt(rawValue, 10);
  if (!Number.isInteger(value) || value <= 0) {
    throw new Error(`${option} must be a positive integer`);
  }
  return value;
}

function isMain() {
  return process.argv[1] && path.resolve(process.argv[1]) === scriptPath;
}
