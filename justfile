set dotenv-load := true

# List available commands
default:
    @just --list

# Phase 1 - Plan: decompose task into a scoped plan
plan task="":
    bash .agents/scripts/plan.sh "{{task}}"

# Phase 2 - Research: parallel research across web, files, and tools
research task="":
    bash .agents/scripts/research.sh "{{task}}"

# Phase 3 - Build: claim sprite, implement, lint, test, open PR
build task="":
    bash .agents/scripts/build.sh "{{task}}"

# Staging tests: run Playwright checks against a deployed preview
# Usage: just test-staging                        (auto-detects latest CF Pages preview)
#        just test-staging https://abc123.relayhawk-site.pages.dev
test-staging url="":
    bash .agents/scripts/test-staging.sh "{{url}}"

# Phase 4 - Eval: score output, route to feature / bug / next
eval:
    bash .agents/scripts/eval.sh

# Phase 5 - Report: distribute results to configured channels
report:
    bash .agents/scripts/report.sh
