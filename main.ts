// Out-of-office one-liner, built as a tiny program that emits entry.txt.
//
// How I read the judging brief, in my own words: before anything is
// funny, the line has to pass as a real away message a worker could
// actually switch on. A joke that floats free of the inbox loses to a
// plainer line that still sounds like an auto-reply. Only after that
// gate do the laughs count: a first-read laugh beats a clever nod,
// every word has to pull weight, the turn should arrive as a surprise,
// and a stock away-message cliche is dead on arrival.
//
// Thesis: the away message delegates urgent work to the desk plant,
// the one coworker who has silently sat through everything, and the
// last beat lands because the plant still looks alive in meetings.
//
// Blind tournament, twenty candidates scored against that brief
// (gate = sounds like a real auto-reply, laugh = first-read reaction,
// end = strength of the closing beat). Notes are mine, kept terse:
//  1 inbox read in the order it stops screaming      gate ok, end soft
//  2 hunting the version of me that had hobbies      long, drifts
//  3 panic quietly, only the auto-reply is working   solid, familiar
//  4 legally unreachable by spreadsheet              cute, thin laugh
//  5 this reply read your email and chose peace      short, a bit smug
//  6 boundaries open, quick question promoted        wordy middle
//  7 calendar, conscience and fridge all said no     list slows it
//  8 desk plant CC'd on everything, knows culture    finalist
//  9 attended the meeting in spirit                  could-be-email cliche
// 10 auto-reply is my hardest worker, wants a raise  meta, decent
// 11 touching grass professionally                   meme, will date fast
// 12 do not reply-all, company watching us miss      funny, scolding tone
// 13 carrier pigeon beats my manager                 manager jab, stock
// 14 recharging means staring at a wall              honest, low surprise
// 15 the OOO is in charge, no context, no mercy      finalist, meta
// 16 queue behind 400 mails and a quick sync         specific, long
// 17 need me, or someone to blame in writing         finalist, bold
// 18 offline, off-duty, off the per-my-last-email    triple beat ok
// 19 auto-reply attends meetings, says nothing       meta, weaker tag
// 20 emergencies to whoever said five minutes        relatable, known
// Final three were 8, 15 and 17. Fifteen is clever about the format
// itself; seventeen is the boldest. Eight wins the head-to-head: the
// picture arrives instantly, the plant is a specific character rather
// than a complaint, and sharpening its tag from knowing the culture
// to still looking alive in meetings gives the line a second laugh
// exactly where the brief wants the strongest beat, at the end.

import * as disk from "node:fs";

// Revision after the first local run: "for urgent matters, contact"
// was corporate padding. "For anything urgent, ask" is shorter, and
// asking a plant is funnier than contacting one, so the turn arrives
// sooner and the closing beat keeps all the weight.
const awayLine =
  "I'm out of office until Monday. For anything urgent, ask my desk plant — it's been CC'd on everything and, unlike me, still looks alive in meetings.";

// Kit numbers, restated plainly: the sealed gate wants a single line
// of real text, at least one character and never more than two
// hundred. Each rule below pairs a test with the complaint it raises,
// so a failure names itself instead of dying silently.
const characterCap = 200;
const gateRules: Array<[boolean, string]> = [
  [awayLine.trim().length >= 1, "blank text never reaches the judge"],
  [awayLine.length <= characterCap, `${awayLine.length} characters breaks the ${characterCap} cap`],
  [!/[\r\n]/.test(awayLine), "a second line would break the one-line rule"],
  [awayLine === awayLine.trim() && !awayLine.includes("  "), "stray spacing wastes characters"],
];
const brokenRules = gateRules.filter(([holds]) => !holds).map(([, complaint]) => complaint);
if (brokenRules.length > 0) {
  throw new Error(`away line refused: ${brokenRules.join("; ")}`);
}

// Where the text lands is the grader's choice, passed through the
// environment, with /output as the standing fallback. Writing beside
// this file instead would hit the read-only grading tree and turn a
// valid entry into a crash, so that path is never touched here.
const destinationFolder = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  disk.mkdirSync(destinationFolder, { recursive: true });
  disk.writeFileSync(`${destinationFolder}/entry.txt`, `${awayLine}\n`, "utf8");
} catch (writeFailure) {
  throw new Error(`entry.txt could not land in ${destinationFolder}: ${String(writeFailure)}`);
}
console.log(`desk plant on duty: ${awayLine.length}/${characterCap} characters`);
