#!/usr/bin/env bash
# Phase 3 - Build
set -euo pipefail
TASK="${1:-}"
claude --dangerously-skip-permissions \
  "Read ~/.agents/Agent-Blueprint.md Phase 3 (Build). ${TASK:+Task: $TASK.} CWD: $(pwd). Claim a sprite via ~/.agents/skills/sprite/scripts/claim-sprite.sh before starting. Release it when done."
