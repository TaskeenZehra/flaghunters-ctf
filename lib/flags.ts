import { createHash } from "crypto";

/** Hash a flag for storage. SHA-256 is fine for CTF flags. */
export function hashFlag(flag: string): string {
  return createHash("sha256")
    .update(flag.trim())
    .digest("hex");
}

/** Validate flag format client & server side */
export function isValidFlagFormat(flag: string): boolean {
  return /^FLAG\{.+\}$/.test(flag.trim());
}

/** Compare submitted flag against stored hash */
export function checkFlag(submitted: string, storedHash: string): boolean {
  const submittedHash = hashFlag(submitted);
  return submittedHash === storedHash;
}
