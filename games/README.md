# Study arcades

Static HTML games for exam practice. No build step or dependencies to play.

| Pack | Folder | Single-file build |
|---|---|---|
| LPI Linux Essentials 010-160 | `linux-essentials/` | `linux-essentials-arcade.html` |
| AWS Cloud Practitioner CLF-C02 | `aws-ccp/` | `aws-ccp-arcade.html` (local only) |
| Microsoft AZ-900 | `az-900/` | `az-900-arcade.html` |

`engine/` is shared. Each pack supplies `content/pack.js` (topics and game content) and `content/bank.json` (multiple-choice bank).
Build one file: `python3 games/tools/build.py <pack> <name>.html`. Serve the folder (`python3 -m http.server` in `games/`) to develop.

AZ-900 content and the extra AWS questions were written for this project. Check facts against Microsoft Learn and AWS documentation before relying on them.
The AWS pack's question bank is derived from private study notes, so `aws-ccp/content/bank.json` and its built HTML are git-ignored.
