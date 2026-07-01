# Linux+ Study Site — Guide & Question-Adding Spec

The single source of truth for how this site is built and **the exact structure every new
question must follow**. When Blake pastes a practice question, follow the "Adding a question"
checklist below to the letter.

Target exam: **CompTIA Linux+ XK0-006** (note: `data.js`'s top comment still says XK0-005 — stale;
the content is XK0-006). Exam booked **2026-07-09**.

---

## 1. What this site is

A static, vanilla-JS study app — **no build step, no framework, no dependencies**. Open
`index.html` in a browser and it runs. All progress saves to `localStorage`.

### Files (load order matters — set in `index.html`)
| File | Role |
|---|---|
| `matrix.js` | Background visual effect only. |
| `data.js` | **The content.** `window.LINUXPLUS` = `{ mnemonics, questions, flashcards, domains }`. |
| `hints.js` | `window.LINUXPLUS_HINTS` + `window.LINUXPLUS_EMOJI` — two arrays, **index-aligned to `questions`**. |
| `docs.js` | `window.D_DOCS` = cram-sheet + study-plan text for the Docs tabs. |
| `app.js` | All behavior (quiz, exam sim, flashcards, dashboard, drills). Wrapped in one IIFE. |
| `styles.css` | All styling. Uses CSS vars: `--accent --amber --green --red --blue --muted --panel-2`. |

### Tabs (in `index.html` nav)
Mnemonics · Flashcards · **Quiz** · **Exam Sim** · Cram Sheet · Plan

---

## 2. Data structures

### Question object (in `data.js` → `questions: [...]`)
```js
{
  domain: "System Management",          // MUST be one of the 5 exact strings below
  q: "Which command makes a service IMPOSSIBLE to start, even manually?",
  options: ["systemctl mask", "systemctl disable", "systemctl stop", "..."],
  answer: 0,                            // 0-based index into options (SINGLE answer)
  explain: "A teaching paragraph — why right is right and why the distractors are wrong."
}
```
- `hint` and `emoji` are **NOT** stored here — they live in `hints.js` and are merged onto each
  question at load by index (`app.js` does `q.hint = HINTS[i]`, `q.emoji = EMOJI[i]`).

### The 5 domains (exact strings — copy/paste, don't retype)
```
"System Management"            (23% of exam)
"Services & User Management"   (20%)
"Security"                     (18%)
"Automation & Scripting"       (17%)
"Troubleshooting"              (22%)
```

### `hints.js` — two index-aligned arrays
- `window.LINUXPLUS_HINTS[i]` — a **FUN, silly** one-line mnemonic for question `i` (see voice below).
- `window.LINUXPLUS_EMOJI[i]` — a short **emoji rebus** (3–6 emojis) for question `i`.
- **Both must stay the same length as `questions`.** Each is numbered with a `// <index>` comment.

### Flashcard object (`flashcards: [...]`)
```js
{ f: "front / prompt", b: "back / answer" }
```

### Current size
**285 questions** (= 285 hints = 285 emoji). Always re-verify with the validation command.

---

## 3. Adding a question — THE CHECKLIST (follow exactly)

When Blake pastes a question:

1. **Only act on the LAST question in the paste.** His pastes include a long list of all question
   titles followed by the current question at the very bottom — **ignore the title list**, process
   only the bottom one.
2. **Strip homoglyphs to ASCII.** The source bank is full of Cyrillic look-alike characters
   (е, а, і, о, с, etc.). Rewrite the question in clean ASCII.
3. **Reframe multi-select → single-best-answer.** If it's "Choose all that apply / choose two,"
   convert it to a single-best-answer question with one correct option. (This is the current
   convention — see note in §6. The real exam *does* have some multi-response, but we keep the bank
   single-answer for now.)
4. **Check for duplicates.** Grep `data.js` for the concept; if it's already covered, **flag it and
   skip** — do not add a near-duplicate.
5. **Append the question object** to the end of `questions: [...]` using the schema in §2.
   - `domain` = one of the 5 exact strings.
   - `answer` = 0-based index.
   - `explain` = a real teaching explanation (why right is right, why each distractor is wrong).
6. **Append a matching `hint`** to `LINUXPLUS_HINTS` in `hints.js` — same index. FUN voice (§4).
7. **Append a matching `emoji`** rebus to `LINUXPLUS_EMOJI` in `hints.js` — same index.
   - All three (question, hint, emoji) go in at the **same position**, so the arrays stay aligned.
8. **Validate** with the command in §5 — confirm `aligned=true` and no empty hints/emoji.
9. **Teach it back in chat** — a brief, plain-English explanation of the concept for Blake.

Lean on Blake's pain points when writing the hint/explain (see `../TRAP-SHEET.md` and the
`linux-plus-pain-points` memory): nice/renice, grub-mkconfig/install, ip/ifconfig, $()/$[ ],
/dev vs /proc vs /sys, OpenSSH/SSL, kill/pkill, cron field order, distro file splits.

---

## 4. Mnemonic voice (for `hint`)

**Fun and silly, NOT technical/dry.** Blake learns by absurd, sticky imagery (bouncers,
honey-badgers, germaphobe SSH, the office villain). Lead with the joke; the answer must still be
recoverable from the quip. One-liners preferred. Examples already in `hints.js`:
- df -i: *"Disk swears there's room but writes bounce? You're out of INODES, not space → df -i. Death by a million tiny files."*
- chattr +i: *"+i and the file goes full honey-badger — even root can't touch it till you chattr -i."*

Emoji rebus = a playful visual hook, read like a tiny comic: question … → … answer.

---

## 5. Validation (no node/deno — use macOS JavaScriptCore)

Always use ABSOLUTE paths. From `site/`:
```bash
osascript -l JavaScript -e '
var win={};
["data.js","hints.js"].forEach(function(f){var s=$.NSString.stringWithContentsOfFileEncodingError(f,4,null).js;eval(s.replace(/window\.LINUXPLUS/g,"win.LINUXPLUS"));});
new Function($.NSString.stringWithContentsOfFileEncodingError("app.js",4,null).js); // parse-check app.js
var q=win.LINUXPLUS.questions.length,h=win.LINUXPLUS_HINTS.length,e=win.LINUXPLUS_EMOJI.length;
"questions="+q+" hints="+h+" emoji="+e+" aligned="+(q===h&&q===e);
'
```
Expect `aligned=true`. This is the gate before declaring a question added.

---

## 6. Features (current behavior)

- **Quiz** (`#view-quiz`): single-answer, instant feedback, autosave/resume. "Next" stays disabled
  until you answer (no skipping). Progress + missed questions tracked.
- **Drill mode**: `startQuiz(indices, /*drill=*/true)`. Used by every "Drill missed" button. In drill
  mode each question shows a big centered **emoji-rebus banner** and a **🧠 Cheat dropdown**
  (`<details>`, collapsed, click to reveal the hint). Fresh quizzes/exam show the hint only inside
  the "Why" box on reveal — never up front.
- **Exam Sim** (`#view-exam`): timed, no instant feedback, flag-and-move, numbered question grid,
  can submit with blanks. Review with explanations + hints at the end.
- **Readiness dashboard** (top of Quiz tab, `renderReadiness()`): countdown to Jul 9, weighted
  projected-readiness % (uses the domain weights in §2), weakest-domain callout, "Drill today's set"
  button (missed pile + weak-domain questions).
- **⚡ Trap drill** (`#trap-btn`, `TRAP_IDX` in app.js): drills Blake's ~27 pain-point questions.
  Indices are position-dependent — **safe only because new questions append at the END.**
- **🚫 NOT/FALSE drill** (`#notfalse-btn`): runtime-built set of negative-phrasing trick questions.
- **Flashcards**: Leitner spaced-repetition (boxes 1–5).

### localStorage keys
`linuxplus.progress.v1` · `linuxplus.activequiz.v1` · `linuxplus.flashcards.v1`

### Important invariant
Because **`TRAP_IDX` and the hint/emoji arrays are index-based**, ALWAYS append new questions to the
END of `questions` (and append hint+emoji at the same end position). Never insert in the middle or
reorder — it silently misaligns hints, emojis, and the trap drill.

### Not built yet (declined for now)
- Multi-response (checkbox) question support — the real exam has a few "choose two"; bank is kept
  single-answer for now.
- PBQ simulator (type-the-command / ordering / matching) — biggest remaining gap vs. the real exam.
