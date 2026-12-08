# One-Shot TypeScript Prompt Formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/korket-cengi/typescript-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/korket-cengi/typescript-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable prompt formula you paste to an AI coding agent to ship a clean,
zero-bug TypeScript app in a single pass. The program writes the formula to
`/output/entry.txt` (1–1000 chars, deterministic).

## Run

```sh
node main.ts   # Node 22+, stdlib only
```

## The formula

See [`formula.txt`](formula.txt). Fill in the placeholders:

- `{{APP}}` — what the app is called
- `{{STACK}}` — e.g. Node 22 + Express, or React + Vite
- `{{FEATURES}}` — what it must do
- `{{STRICTNESS}}` — `strict` (default) or `pragmatic`

## Example

```
Build TaskCLI — a Node 22 TypeScript CLI that manages a todo list
stored in a JSON file.
...
```

## Why it works

- Role + placeholders make it reusable across projects.
- Concrete constraints: `strict: true`, `noUncheckedIndexedAccess`, no
  escape hatches (`any`, `as unknown`, `@ts-ignore`, `@ts-expect-error`,
  `eslint-disable`), explicit `Result<T, Error>` error handling, tests.
- A verification loop with proof: build + lint + test must all be green
  before the agent may call the app shipped, and it must paste the output.

## License

MIT — see [LICENSE](LICENSE).
