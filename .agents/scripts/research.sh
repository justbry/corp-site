#!/usr/bin/env bash
# Phase 2 - Research
set -euo pipefail
TASK="${1:-}"
claude --dangerously-skip-permissions \
  "Read ~/.agents/Agent-Blueprint.md Phase 2 (Research). ${TASK:+Task: $TASK.} CWD: $(pwd). Write research to .agents/plans/$(date +%Y-%m-%d)-research.md"
