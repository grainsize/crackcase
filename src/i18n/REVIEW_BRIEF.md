# Translation polish brief (재료 탐정 / Material Detective)

The game's Korean pages (/home/claude/season/{index,case,ch1,ch2,ch3}.html) were machine-localized by
replacing each Korean text *fragment* separately (fragments are cut at quotes, backticks, <tags>, ${...}).
Results are /home/claude/season/<page>.<lang>.html (lang = en, zh, ja). Because fragments were translated
in isolation, sentences that span ${...}, <b>…</b>, quotes, or several fragments can read wrong
(word order, dangling words, duplicated words, wrong capitalization mid-sentence, "x"/"times" after numbers,
English possessives broken, etc.). Some long texts may also just be stiff or slightly wrong.

YOUR JOB: read every player-visible text in your assigned page(s)/language, compare against the Korean
original line (same line numbers in <page>.html and <page>.<lang>.html — lines correspond 1:1), and write
fixes as a JSON list of [old, new] string pairs to /home/claude/i18n/post_<lang>_<page>.json
(one file per page; omit the file if no fixes).

Rules for each pair:
- `old` must be an exact substring of the CURRENT /home/claude/season/<page>.<lang>.html and occur EXACTLY ONCE
  (include enough context to be unique). Pairs are applied in order to the generated file.
- Only change human-readable text. You MAY move ${...} expressions or <b>/<i>/<span> tags within the text to fix
  word order, but never alter the code inside ${...}, attribute values, ids, classes, JS identifiers or logic.
- Inside JS strings never introduce ASCII ' " or ` ; use ’ “ ” instead. Keep \n escapes as they are.
- Keep facts, numbers, units, names exactly as in the Korean. Keep text length similar (UI space is limited).
- Follow /home/claude/i18n/GLOSSARY.md terminology. Choice labels 가/나/다/라 are A/B/C/D in every language.
- Speaker names, item names and evidence names must stay consistent across the whole page (check repeated uses).
- en: natural, concise English; sentence case (no random Capitalized Words mid-sentence); smart quotes.
- zh: natural Mainland Simplified Chinese, full-width punctuation. ja: natural Japanese, consistent です/ます
  for narration/UI, characters' speech in suitable register.

VERIFY before finishing: write a small python script that loads the current <page>.<lang>.html, checks each
`old` occurs exactly once, applies all pairs, writes to /tmp/<lang>_<page>_test.html, and then run
`python3 /tmp/jscheck.py /tmp/<lang>_<page>_test.html` (prints nothing if all inline scripts parse).
Fix any problem. Do NOT modify files under /home/claude/season or build scripts yourself.
Reply with only: number of pairs per page, and up to 5 notable issues you fixed.
