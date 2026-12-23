# net-work

A browser app that simulates the job of a network administrator at Tarrowick, a fictional company with 1,200 users. Idris owns the project, uses it for daily practice, and is learning networking, Git and GitHub Actions through it.

## Git belongs to Idris

- Never run a Git or GitHub command that changes anything. Reading with `git status`, `git log` or `git diff` is fine.
- When work is ready, list every file changed and where in the file, then give the commands for Idris to run.
- Explain each command twice: what it does in general, and what it does at this moment. Explain every flag and argument.
- Follow the usual flow: a short-lived branch, small commits with clear messages, a pull request, passing checks, then merge.
- As Idris gains confidence, ask him to propose the commands first, then check them.

## GitHub Actions

Add one check at a time and explain every line. After adding a check, have Idris break it on purpose, find the failure in the log and fix it.

## First release

- One company: 5 floors, 16 departments, 1,200 users.
- Ten root causes across the OSI layers, with varied locations and symptoms.
- A terminal, network map, tickets, monitoring and notes in one-hour sessions.
- Difficulty that adapts to each skill.
- A review after every five sessions, with no grades before then.
- Not included: other companies, cloud administration faults, design projects, or AI-written tickets and grading. Suggest an issue for later instead of building these.

Build in this order, and finish each milestone before the next:

1. Repository and pipeline
2. Map, terminal and three tickets
3. All ten root causes, monitoring, adaptive difficulty and saved progress
4. Weekly review, released as version 0.1

## How the simulation must behave

- Results come from the state of the network, never from a script. Any valid fix works, and a wrong fix has consequences.
- Never offer answers as multiple choice or name the OSI layer. The list of physical actions is the same on every ticket.
- A command that isn't supported says so. Never invent output.
- Compare each scenario with vendor documentation and record the source in its file.
- Don't reveal answers in chat, commit messages or pull requests. Label spoilers.

## Code

- Plain JavaScript modules, HTML and CSS. No outside libraries in the app.
- Code in `src/engine/` never touches the screen.
- `data/` holds facts, not behavior.
- Add or update tests with every change in behavior.
- Note visible changes in `CHANGELOG.md`.
- This repository is public. Never add passwords, keys or personal information.

## Commands

- `npm start` runs the app at http://localhost:4173
- `npm test` runs the tests
