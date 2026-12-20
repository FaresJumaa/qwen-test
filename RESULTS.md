# Local CPU coding-model run 1

**Environment:** 4 vCPU, 15 GB RAM, no GPU. llama.cpp (llama-server, built from the source bundled in the `llama-cpp-python` 0.3.38 sdist, because github.com releases were blocked by the proxy). `-c 16384 -t 4 -ctk q8_0 -ctv q8_0`.

**Model:** Qwen3-Coder-30B-A3B-Instruct, unsloth `UD-Q2_K_XL` (11.8 GB). Q3 variants (13.3-14.7 GB) were rejected: not enough headroom with 16K context on 15 GB. Not run: Qwen2.5-Coder-14B Q4_K_M (not enough time; one run only).

## Performance
| Metric | Value |
|---|---|
| Model load (server start to ready) | ~11 s |
| RAM used (used + page cache, mmap) | ~9.4 GB used + ~5.2 GB cache, free ~1.7 GB; no OOM |
| Prompt eval | 195 tokens, 29.8 tok/s (6.5 s) |
| Generation | 4009 tokens, 6.3 tok/s avg (started ~8.5, fell to ~6.5 as context grew) |
| Total time | 642 s (~10.7 min) |

## Functional checks (Playwright/Chromium, `runs/eval.js`)
| Check | Result |
|---|---|
| Runs without console errors | PASS |
| Three files produced as requested | PASS |
| Arabic toggle switches to RTL + Arabic text | PASS |
| localStorage save + table row + persists on reload | PASS |
| Delete removes row and localStorage entry | PASS |
| Responsive at 360px (no horizontal scroll) | PASS |
| Doctor dropdown searchable; "2" finds 002 | **FAIL**: plain `<select>`, no search input. The `input` listener on a select never fires usefully; native typeahead of "2" selects nothing |
| Errors shown under each field on submit | **FAIL** in practice: `required` attributes make the browser block submit with native tooltips, so the custom error code never runs |
| Saudi phone validation | **FAIL** in practice for the same reason. With `novalidate` forced, the logic is correct (rejects 0612345678, 05123, +966...; accepts 0512345678), so the code is right but unreachable |

Score: 6 of 9 pass. Both failures are first-order requirements (search, visible validation errors).

## Verdict
- As a CPU backup: usable for scaffolding and boilerplate, but at 6 tok/s a 4K-token answer takes ~11 min, and Q2 quantization shows (misses of explicit requirements).
- Versus Claude on this task: noticeably behind. Claude would normally deliver a working searchable combobox and visible validation in one pass; this model needs a review and fix round.
- GPU: 24 GB (e.g. RTX 3090/4090) runs 30B-A3B at Q4/Q5 with 30-80+ tok/s; 16 GB is the practical minimum (Q3 / 14B Q4).

Outputs: `runs/qwen3-coder-30b-a3b-q2kxl/` (raw.md, index.html, style.css, app.js, en/ar/mobile360 WebP). Model file deleted, not committed.
