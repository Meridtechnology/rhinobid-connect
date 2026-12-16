"""Zero-dependency HMAC-SHA256 webhook verifier for RhinoBid Connect."""

import hashlib
import hmac
import time
from typing import Optional, Tuple


def compute_merid_hmac_signature(
    raw_body: str,
    timestamp_unix: int,
    secret: str,
    request_id: Optional[str] = None,
) -> str:
    trimmed_req_id = (request_id or "").strip()
    signed_payload = (
        f"{timestamp_unix}.{trimmed_req_id}.{raw_body}"
        if trimmed_req_id
        else f"{timestamp_unix}.{raw_body}"
    )
    return hmac.new(
        secret.encode("utf-8"),
        signed_payload.encode("utf-8"),
        hashlib.sha256,
    ).hexdigest()


def verify_merid_hmac_signature(
    raw_body: str,
    signature_header: Optional[str],
    timestamp_header: Optional[str],
    secret: str,
    request_id_header: Optional[str] = None,
    max_skew_seconds: int = 300,
    now_epoch_seconds: Optional[int] = None,
) -> Tuple[bool, Optional[str]]:
    if not secret:
        return False, "missing_secret"
    if not signature_header:
        return False, "missing_signature"

    try:
        ts = int(str(timestamp_header or "").strip())
    except ValueError:
        return False, "timestamp_out_of_window"

    now = int(time.time()) if now_epoch_seconds is None else int(now_epoch_seconds)
    if abs(now - ts) > max_skew_seconds:
        return False, "timestamp_out_of_window"

    expected = compute_merid_hmac_signature(raw_body, ts, secret, request_id_header)
    if not hmac.compare_digest(expected, signature_header.strip()):
        return False, "signature_mismatch"

    return True, None
