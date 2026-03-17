#!/usr/bin/env bash
# Phase 1 - Plan
set -euo pipefail
TASK="${1:-}"
claude --dangerously-skip-permissions \
  "Read ~/.agents/Agent-Blueprint.md Phase 1 (Plan). ${TASK:+Task: $TASK.} CWD: $(pwd). Write plan to .agents/plans/$(date +%Y-%m-%d)-plan.md"
