export const WEBSITE_PACKAGE_PRICE_RUPEES = 9999;
export const WEBSITE_PACKAGE_AMOUNT_PAISE = WEBSITE_PACKAGE_PRICE_RUPEES * 100;

export async function verifyHmacSha256(
  secret: string,
  message: string,
  providedHex: string,
): Promise<boolean> {
  if (!/^[a-f\d]{64}$/i.test(providedHex)) return false;

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const digest = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message));
  const expected = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
  let difference = expected.length ^ providedHex.length;
  for (let index = 0; index < expected.length; index += 1) {
    difference |= expected.charCodeAt(index) ^ providedHex.toLowerCase().charCodeAt(index);
  }
  return difference === 0;
}