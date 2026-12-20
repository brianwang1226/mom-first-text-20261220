// Mom's first text: all caps by accident, and the fix she trusts
// is not the phone in her hand but the house phone.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "HI THIS IS MOM WHY AM I SHOUTING I DID NOT PRESS CAPS CALL THE HOUSE PHONE";

const CAP = 120;
const length = [...text].length;
if (length < 1 || length > CAP) {
  throw new Error(`text runs ${length} chars, past the ${CAP} cap`);
}
if (text.includes("\n")) {
  throw new Error("text must stay on one line");
}

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), text, "utf8");
