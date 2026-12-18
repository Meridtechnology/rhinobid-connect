import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { computeMeridHmacSignature, verifyMeridHmacSignature } from '../webhooks/verify-webhook.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === '__pycache__') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

const ALL_FILES = walkFiles(ROOT);

test('all JSON files parse cleanly', () => {
  const jsonFiles = ALL_FILES.filter((f) => f.endsWith('.json'));
  assert.ok(jsonFiles.length >= 10, `Expected at least 10 JSON files, got ${jsonFiles.length}`);
  for (const file of jsonFiles) {
    const raw = fs.readFileSync(file, 'utf8');
    assert.doesNotThrow(() => JSON.parse(raw), `Invalid JSON in ${path.relative(ROOT, file)}`);
  }
});

test('server.json conforms to MCP Registry 2025-12-11 requirements', () => {
  const srv = JSON.parse(fs.readFileSync(path.join(ROOT, 'server.json'), 'utf8'));
  assert.equal(srv.$schema, 'https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json');
  assert.equal(srv.name, 'com.rhinotenders/rhinobid-mcp');
  assert.ok(srv.description.length <= 100, `Description too long (${srv.description.length} > 100)`);
  assert.equal(srv.websiteUrl, 'https://bid.rhinotenders.com/integrations');
  assert.equal(srv.repository.source, 'github');
  assert.ok(Array.isArray(srv.remotes) && srv.remotes.length === 2);
  assert.equal(srv.remotes[0].type, 'streamable-http');
  assert.equal(srv.remotes[0].url, 'https://mcp.rhinotenders.com/bid');
  for (const remote of srv.remotes) {
    assert.equal(remote.type, 'streamable-http');
    assert.ok(remote.url.startsWith('https://'));
  }
});

test('glama.json declares schema and maintainer', () => {
  const glama = JSON.parse(fs.readFileSync(path.join(ROOT, 'glama.json'), 'utf8'));
  assert.equal(glama.$schema, 'https://glama.ai/mcp/schemas/server.json');
  assert.ok(Array.isArray(glama.maintainers) && glama.maintainers.length > 0);
});

test('OpenAPI 3.1.0 and Postman v2.1 collections contain expected routes', () => {
  const oa = JSON.parse(fs.readFileSync(path.join(ROOT, 'openapi/openapi.json'), 'utf8'));
  assert.equal(oa.openapi, '3.1.0');
  assert.ok(Object.keys(oa.paths).length >= 70);
  assert.ok('/v1/mcp' in oa.paths);
  assert.ok('/v1/integrations/catalog' in oa.paths);
  assert.ok('/v1/integrations/dume/generate' in oa.paths);

  const pm = JSON.parse(fs.readFileSync(path.join(ROOT, 'postman/rhinobid-connect.postman_collection.json'), 'utf8'));
  assert.ok(Array.isArray(pm.item) && pm.item.length >= 13);
});

test('X-Merid-Signature HMAC-SHA256 verifier matches backend formula and rejects tampering', () => {
  const secret = 'test_signing_secret_only';
  const body = JSON.stringify({ eventType: 'contract.awarded', organizationId: '00000000-0000-4000-8000-000000000000', data: { bidId: '1' } });
  const now = 1765872000;
  const sig = computeMeridHmacSignature(body, now, secret);

  assert.equal(verifyMeridHmacSignature({ rawBody: body, signatureHeader: sig, timestampHeader: String(now), secret, nowEpochSeconds: now }).valid, true);
  assert.equal(verifyMeridHmacSignature({ rawBody: body + ' ', signatureHeader: sig, timestampHeader: String(now), secret, nowEpochSeconds: now }).valid, false);
  assert.equal(verifyMeridHmacSignature({ rawBody: body, signatureHeader: sig, timestampHeader: String(now - 600), secret, nowEpochSeconds: now }).valid, false);
  assert.equal(verifyMeridHmacSignature({ rawBody: body, signatureHeader: sig, timestampHeader: `${now}abc`, secret, nowEpochSeconds: now }).valid, false);

  const sigWithReqId = computeMeridHmacSignature(body, now, secret, 'req-123');
  assert.equal(verifyMeridHmacSignature({ rawBody: body, signatureHeader: sigWithReqId, timestampHeader: String(now), requestIdHeader: 'req-123', secret, nowEpochSeconds: now }).valid, true);
  assert.equal(verifyMeridHmacSignature({ rawBody: body, signatureHeader: sigWithReqId, timestampHeader: String(now), requestIdHeader: 'req-999', secret, nowEpochSeconds: now }).valid, false);
});

test('n8n IF v2 workflows use valid v2 conditions schema', () => {
  const n8nDir = path.join(ROOT, 'automation', 'n8n');
  const files = fs.readdirSync(n8nDir).filter((f) => f.endsWith('.json'));
  assert.equal(files.length, 3);
  for (const file of files) {
    const wf = JSON.parse(fs.readFileSync(path.join(n8nDir, file), 'utf8'));
    const ifNode = wf.nodes.find((n) => n.type === 'n8n-nodes-base.if');
    assert.ok(ifNode, `Missing IF node in ${file}`);
    assert.equal(ifNode.typeVersion, 2);
    assert.ok(Array.isArray(ifNode.parameters?.conditions?.conditions), `Invalid IF v2 conditions array in ${file}`);
    assert.equal(ifNode.parameters.conditions.combinator, 'and');
  }
});

test('zero secrets, zero real tokens, zero staging URLs, and zero customer leaks in public repo', () => {
  const forbiddenPatterns = [
    { name: 'client name GEAT', re: /\bgeat\b/i },
    { name: 'staging or preprod URL', re: /(preprod\.rhinotenders\.com|staging-bid\.rhinotenders\.com|urkuad1xz3)/i },
    { name: 'live connect key', re: /\brt_conn_live_[0-9a-f]{24,}/i },
    { name: 'live bearer token', re: /\brt_(live|prod)_[a-zA-Z0-9]{16,}/ },
    { name: 'rhinobid live agent token', re: /\brb_agt_[0-9a-f]{24,}/i },
    { name: 'live webhook secret', re: /\bwhsec_[A-Za-z0-9]{32,}\b/ },
    { name: 'JWT token', re: /\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/ },
    { name: 'private key block', re: /-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
    { name: 'AWS access key', re: /\bAKIA[0-9A-Z]{16}\b/ },
    { name: 'AI signature', re: /Co-Authored-By:\s*(Claude|Gemini|Antigravity|OpenAI)/i },
  ];

  for (const file of ALL_FILES) {
    if (file === path.join(ROOT, 'tests', 'validate.mjs')) continue;
    const raw = fs.readFileSync(file, 'utf8');
    for (const { name, re } of forbiddenPatterns) {
      assert.equal(re.test(raw), false, `Forbidden pattern (${name}) found in ${path.relative(ROOT, file)}`);
    }
  }
});
