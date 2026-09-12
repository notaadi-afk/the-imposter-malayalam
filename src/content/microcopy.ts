// Original flavor lines only — no movie dialogue, lyrics, or copyrighted
// text. These are generic, everyday Manglish interjections/phrases used
// the way any Malayali friend group would use them in conversation.

function pick(lines: string[]): string {
  return lines[Math.floor(Math.random() * lines.length)];
}

const HOME_LINES = [
  "Someone here is lying. 👀",
  "Pass the phone. Trust nobody.",
  "Ready to find the sus one?",
  "Ningalude koottil oru imposter undu.",
];

const REVEAL_NORMAL = [
  "Adipoli vaakku ketto!",
  "Sheri sheri, clue mathram parayu!",
  "Kidu word aanu ee!",
  "Vaakku parayaruthu, clue mathram!",
  "Pwoli - ready aayi kalikkam!",
];

const REVEAL_IMPOSTER = [
  "Aiyyo... ningal aanu imposter!",
  "Bluff mode ON. Act nannayi cheyyanam!",
  "Onnum ariyilla - pakshe confidence venam!",
  "Sookshichu kalikkanam, illenkil pani kittum!",
  "Clue kandupidichu rakshappedu!",
];

const ROUND_START_LINES = [
  "Someone here is the IMPOSTER.",
  "Oru bluff master ivide undu.",
  "One of you is faking it. Find them.",
  "Rahasyam ippo thudangunnu.",
];

const RESULTS_CAUGHT = [
  "ADIPOLI! BUSTED! 🔥",
  "KIDU DETECTION! CAUGHT RED-HANDED!",
  "SHERI SHERI — IMPOSTER OUT!",
  "TEAM WINS! NALLA OBSERVATION!",
];

const RESULTS_ESCAPED = [
  "AIYYOO... IMPOSTER SURVIVED! 😭",
  "BLUFF WON THIS ROUND!",
  "ENTHA ITH?! CLEAN GETAWAY!",
  "IMPOSTER SAFE. ADUTHATHU NOKKAM!",
];

export function randomHomeLine(): string {
  return pick(HOME_LINES);
}

export function randomRevealLine(isImposter: boolean): string {
  return pick(isImposter ? REVEAL_IMPOSTER : REVEAL_NORMAL);
}

export function randomRoundStartLine(): string {
  return pick(ROUND_START_LINES);
}

export function randomResultsLine(imposterCaught: boolean): string {
  return pick(imposterCaught ? RESULTS_CAUGHT : RESULTS_ESCAPED);
}
