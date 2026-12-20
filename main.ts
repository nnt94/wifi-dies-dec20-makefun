// Wi-Fi Dies, One Sentence: The Funny Backup Plan — make.fun entry
// "Delayed Hourly, Tiny Pretzels Five Dollars".
// Motif scan of 2,200 field titles (live 10:08 VN 20/12/2026, field
// 3,263): the crowded clusters are router funerals (funeral 95,
// candlelit 78, candle 113), campfires (50), talking to family /
// strangers in the house (49), fridge-light summits (49), houseplants
// (47), promoting the cat to router (cat 46), carrier pigeons (19),
// medieval backup networks (17), password chanting (26) and staring
// at the buffering wheel (26). Boarding passes and pretzels appear in
// none of the 2,200 scanned titles, airport in only 3.
// So this entry changes the comedy mechanism entirely: no funeral, no
// candlelight, no animal staff. The dead Wi-Fi turns the living room
// into an airport — everyone gets a paper boarding pass for a flight
// that was never leaving, the delay is renewed hourly like a real
// departure board, and the plan's final escalation is the most
// airport detail of all: charging five dollars for a tiny pretzel.
// The joke is repeatable in one breath and needs no link, account
// name, personal detail or file reference, inside the 240 gate.
// Revision pass (20/12/2026): compared ten candidates with exact
// lengths (123–173 characters) — loading-spinner impersonation,
// reading the terms and conditions aloud, mailing myself "still no
// signal", emergency-internet solitaire, nature-documentary
// narration, office hours for boredom — and kept the airport line
// unchanged at 152/240 characters. It is the only candidate whose
// plan escalates in three beats a listener can picture (passes,
// hourly delay, five-dollar pretzel), the pretzel price is the
// specific detail that makes it repeatable, and "delay our flight
// hourly" beats the longer "complain like seasoned travellers"
// ending because the delay itself, renewed forever for a flight
// that never existed, is funnier than explaining the complaint.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "When the Wi-Fi dies, I hand out paper boarding passes for the living room, delay our flight hourly, and charge everyone five dollars for a tiny pretzel.";

// Gate: UTF-8 text of 1 to 240 characters, one sentence.
const LIMIT = 240;
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line, no line breaks");
}
if (line.length < 1 || line.length > LIMIT) {
  throw new Error(`line is ${line.length} characters, gate allows 1-${LIMIT}`);
}
const sentences = line.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1) {
  throw new Error(`line must be one sentence, found ${sentences.length}`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/${LIMIT} characters, 1 sentence -> ${out})`);
