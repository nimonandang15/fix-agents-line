# fix-agents-line

[![make.fun](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/nimonandang15/fix-agents-line/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/nimonandang15/fix-agents-line/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

One system-prompt line for AI coding agents, targeting the hallucinated-API
failure mode: it forces the agent to verify every call against the real
installed package and quote the `file:line` it checked, instead of inventing
an API from memory.

Running `main.ts` (Node 22) writes the line to `/output/entry.txt`:

> Never call an API from memory: open the installed package, read the real signature, quote the file:line in your reply, and if it doesn't exist, say so instead of inventing it.

Entry for [One Sentence That Fixes Coding Agents](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b) on make.fun.
