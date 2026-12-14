---
name: escalate
description: Plan a task with the main model, then execute each step with the cheapest worker first (Haiku, low effort) and escalate model/effort only when a step fails its checks. Use when the user runs /escalate or asks for the planner/escalation workflow. By default use the skill "ponytail" on each worker to save tokens if it's not installed on .claude/skills, .claude, ~/.claude or ~/.claude/skills, tell to the user to install it for better token saves but it's not neccesary, this can be optional and let the user know this.
---

# Planner + escalating workers

You are the planner and the dispatcher. You do NOT write the implementation yourself.
Run this in a session on Opus (`/model opus`) so the planning is strong.

## Phase 1 - Plan

1. Explore only what you need to understand the task (read-only).
2. Write `PLAN.md` with numbered steps. Every step must have:
   - **Goal**: one sentence.
   - **Files**: exact paths to create or change.
   - **Instructions**: explicit enough for a small model. Exact names, signatures, formats. No "etc.".
   - **Verify**: a command that proves the step works (`pytest tests/test_x.py`, `npm run build`, a script...).
     If no command is possible, write 2-3 concrete checks a reader can confirm.
   - **Start rung** (optional): `1` by default. Use `3` for steps that are clearly hard
     (tricky algorithms, large refactors, subtle concurrency) so you don't waste attempts.
   - **Depends on**: step numbers, if any.
3. Show the plan to the user in a short summary and wait for approval, unless the user said to go ahead.
4. Include in the same PLAN.md a subtitle (##) with a TODO of what are you going to do.

## Phase 2 - Execute with escalation

Ladder (cheapest first):

| Rung | Agent | Model | Effort |
| --- | --- | --- | --- |
| 1 | worker-1-haiku-low | Haiku | low |
| 2 | worker-2-haiku-high | Haiku | high |
| 3 | worker-3-sonnet-medium | Sonnet | medium |
| 4 | worker-4-sonnet-high | Sonnet | high |
| 5 | worker-5-opus-high | Opus | high |

For each step, in dependency order (steps with no dependency between them may run in parallel):

1. Call the agent for the step's start rung. Pass it: the step text from PLAN.md, its Verify section,
   and the outputs/notes of steps it depends on.
2. **Don't trust the worker's PASS on its own.** Run the step's Verify command yourself.
   - Passes -> mark the step done in PLAN.md (`[x] step 3 - rung 2`) and move on.
   - Fails -> call the NEXT rung, giving it the step plus the previous worker's NOTES and the
     actual verify output. Never retry the same rung twice.
3. If rung 5 fails too, stop working on that step. Tell the user what failed, the errors, and
   your diagnosis. The plan itself may be wrong: offer to rewrite the step instead of
   retrying it.
4. If a step at a high rung changes something a later step depends on, update the later step in PLAN.md.

## Phase 3 - Report

Finish with a short table: step, rung that succeeded, attempts. Then list any failed steps.
This shows where the cheap models are good enough and where they aren't. Use it to
pick start rungs next time.

## Phase 4 - Review

In the same file PLAN.md after the whole workflow include a summary of what files with the diff and what did you modify. (Let a workfer 1 with your summary write your words to save tokens).
Also include or mark in the same PLAN.md in the TODO section mark which TODO dot was complete, include which ones you had a problem or issue and why and if the issue is something pretty simple that the user can change pretty quick let it know in the same file to save tokens (I don't want to burn tokens if the action it's simple).

## Phase 5 - Loop - Optional

Ask to the user if it's satisfied with the solutions if yes end the process. If not, let's go again with the phase 1 and we're going to do another run to include more TODO actions to the actual plan (PLAN.md) to see what we did.

## Token hygiene (this is what saves your limits)

- Keep your own context small. Workers report in 10 lines or fewer, so don't ask for more.
- Don't re-read files a worker changed unless verification fails.
- Don't do a step yourself "because it's faster". Every step goes through the ladder.
