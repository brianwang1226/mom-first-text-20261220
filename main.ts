// Mom's first text: all caps by accident, and the fix she trusts
// is not the phone in her hand but the house phone.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "HI THIS IS MOM WHY AM I SHOUTING I DID NOT PRESS CAPS CALL THE HOUSE PHONE";

const length = [...text].length;
if (length < 1 || length > 120) {
  throw new Error(`text runs ${length} chars, past the 120 cap`);
}

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), text, "utf8");
