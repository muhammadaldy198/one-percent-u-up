import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I stayed alive at one percent through your breakup call, 214 photos of your ex's wedding, and the 2 a.m. playlist; I died rather than send 'u up?'";

// The laptop held on through the whole wedding; the dance floor was the last straw.
// One breath, one excuse, punchline last.
// Escalation: call, wedding photos, playlist, then the intervention.
if (excuse.length < 1 || excuse.length > 200) {
  throw new Error("excuse must be 1-200 characters");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
