/*
 * Request guards for the form routes. Import-free (no server-only, no Next) so `node --test`
 * can exercise them directly.
 */

/** Largest JSON body a form route reads. The biggest legitimate form is well under 8 KB. */
export const MAX_BODY_BYTES = 16 * 1024;

export const TOO_LARGE = Symbol("body too large");

/**
 * Parse a JSON body while counting bytes as they stream in, so a missing or lying
 * Content-Length cannot get past the cap. Returns TOO_LARGE past the limit, null if unparseable.
 */
export async function readJsonCapped(req: Request, max = MAX_BODY_BYTES): Promise<unknown | typeof TOO_LARGE> {
  const declared = Number(req.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > max) return TOO_LARGE;
  if (!req.body) return null;
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > max) {
      await reader.cancel().catch(() => {});
      return TOO_LARGE;
    }
    chunks.push(value);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return null;
  }
}

/**
 * What to do when TURNSTILE_SECRET_KEY is empty. Production fails closed: a missing secret must
 * not silently turn the human check off. Anywhere else the check is skipped so local work and
 * previews function before Turnstile is configured.
 */
export function turnstileWithoutSecret(vercelEnv: string | undefined): "skip" | "reject" {
  return vercelEnv === "production" ? "reject" : "skip";
}
