import crypto from 'node:crypto';

/**
 * Compute RhinoBid X-Merid-Signature (lowercase hex HMAC-SHA256).
 * Matches RhinoBid backend computeMeridHmacSignature exactly.
 *
 * @param {string} rawBody
 * @param {number} timestampUnix
 * @param {string} secret
 * @param {string} [requestId]
 * @returns {string}
 */
export function computeMeridHmacSignature(rawBody, timestampUnix, secret, requestId) {
  const trimmedReqId = (requestId ?? '').trim();
  const signedPayload = trimmedReqId
    ? `${timestampUnix}.${trimmedReqId}.${rawBody}`
    : `${timestampUnix}.${rawBody}`;
  return crypto
    .createHmac('sha256', secret)
    .update(signedPayload, 'utf8')
    .digest('hex');
}

/**
 * Verify a RhinoBid outbound webhook delivery with constant-time comparison
 * and replay window enforcement on X-Merid-Timestamp.
 *
 * @param {{
 *   rawBody: string,
 *   signatureHeader: string | undefined | null,
 *   timestampHeader: string | undefined | null,
 *   requestIdHeader?: string | undefined | null,
 *   secret: string,
 *   maxSkewSeconds?: number,
 *   nowEpochSeconds?: number,
 * }} params
 * @returns {{ valid: boolean, reason?: string }}
 */
export function verifyMeridHmacSignature({
  rawBody,
  signatureHeader,
  timestampHeader,
  requestIdHeader,
  secret,
  maxSkewSeconds = 300,
  nowEpochSeconds = Math.floor(Date.now() / 1000),
}) {
  if (!secret || typeof secret !== 'string') {
    return { valid: false, reason: 'missing_secret' };
  }
  if (!signatureHeader || typeof signatureHeader !== 'string') {
    return { valid: false, reason: 'missing_signature' };
  }
  const tsRaw = String(timestampHeader ?? '').trim();
  if (!/^[1-9]\d{9,11}$/.test(tsRaw)) {
    return { valid: false, reason: 'timestamp_out_of_window' };
  }
  const ts = Number(tsRaw);
  if (!Number.isSafeInteger(ts) || Math.abs(nowEpochSeconds - ts) > maxSkewSeconds) {
    return { valid: false, reason: 'timestamp_out_of_window' };
  }

  const expected = computeMeridHmacSignature(rawBody, ts, secret, requestIdHeader ?? undefined);
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(signatureHeader.trim(), 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { valid: false, reason: 'signature_mismatch' };
  }

  return { valid: true };
}
