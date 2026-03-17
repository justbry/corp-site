#!/usr/bin/env bash
# Phase 4 - Eval
set -euo pipefail
claude --dangerously-skip-permissions \
  "Read ~/.agents/Agent-Blueprint.md Phase 4 (Eval). CWD: $(pwd). Write eval report to .agents/outputs/$(date +%Y-%m-%d)/eval-report.md"
