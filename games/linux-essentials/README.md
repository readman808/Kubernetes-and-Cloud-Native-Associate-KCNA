# Linux Essentials Arcade

Five study games for the LPI Linux Essentials 010-160 exam, in plain HTML, CSS and JavaScript. No build step and no dependencies.

| Game | What it drills |
| --- | --- |
| Terminal Lab | 18 missions in a simulated shell. A mission passes when the filesystem reaches the goal state, so any valid command sequence counts. |
| Quiz Quest | Single answer, select-all and type-the-answer questions, three lives, streak bonuses. |
| True/False Blitz | 60 seconds, wrong answers cost 5 seconds. |
| Match Rush | Pair commands and terms with their meaning, three timed rounds. |
| Tree Hunt | Which directory holds it, 15 seconds a question. |

Progress (XP, rank, per-topic readiness, cleared missions) is stored in the browser's `localStorage` only.

## Single-file version

`linux-essentials-arcade.html` is the whole game in one file. Double-click it to play offline, or send it to anyone. Rebuild it after changing any source file with `python3 ../tools/build.py linux-essentials linux-essentials-arcade.html (from the games folder)`.

## Run the multi-file version

Serve the folder over HTTP, because the question bank is loaded with `fetch`:

```
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Layout

```
index.html                  page shell
style.css                   all styles
../engine/js/shell.js               simulated shell and filesystem (no DOM)
../engine/js/app.js                 hub, progress and the five game modes
content/pack.js topics, typed answers, extra true/false, match pairs,
                            Tree Hunt items and Terminal Lab missions
content/bank.json           multiple-choice and true/false bank
```

## Making a game for another exam

The engine reads only `window.CONTENT`. Copy `content/pack.js`, change `meta`, `topics`, and the content arrays, write a new `bank.json`, and point `index.html` at the new file. Terminal Lab missions only make sense for command-line exams; the other four modes work for any subject.

## Where the question bank came from

`content/bank.json` was built from the Linux Essentials practice workbook and practice deck. The deck is an OCR conversion of a video and contains text damage such as `Isblik` for `lsblk`, so the build used the clean workbook as the primary source and cross-checked the correct answers against the deck. Questions that exist only in the deck were kept only when every word also appears in the clean documents. 256 such questions were dropped as probably garbled. These are practice questions, not real exam content.
