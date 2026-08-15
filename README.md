# Signal — AI Lead Qualifier

Turn structured prospect context into a visible fit score, signal-by-signal reasoning, and a human-reviewed next action. Project 02 in the Jamil Darwish Automation Lab.

[![Verify](https://github.com/Jamilof1/ai-lead-qualifier/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Jamilof1/ai-lead-qualifier/actions/workflows/ci.yml)
[View in Jamil Darwish's portfolio](https://jamildarwish.com/#automation-lab) · [MIT License](./LICENSE)

![AI Lead Qualifier interface](./public/preview.png)

## Modes

- **Demo:** transparent 100-point scoring runs in the browser with no account or API.
- **AI:** your chosen model reviews the current lead and recommends questions and next actions. The key stays in the local Node server.

## Quick start

Requires Node.js 22+.

```bash
git clone https://github.com/Jamilof1/ai-lead-qualifier.git
cd ai-lead-qualifier
npm install
npm run dev
```

For AI mode, copy `.env.example` to `.env`, add `AI_API_KEY`, and restart `npm run dev`. On PowerShell: `Copy-Item .env.example .env`.

## AI settings

`AI_MODEL=gpt-5`, `AI_BASE_URL=https://api.openai.com/v1`, and `AI_API_STYLE=responses` are the defaults. OpenAI-compatible providers can use their own base URL/model and `AI_API_STYLE=chat`. Never commit `.env`.

## Features

- Guided lead intake and live completeness.
- Explainable pain, budget, timing, authority, and scale signals.
- Priority, Develop, and Nurture routes.
- Optional AI review plus Markdown copy/download.
- Synthetic sample, accessible controls, and reduced-motion support.

## Commands

`npm run dev` starts client + API, `npm test` runs domain tests, `npm run build` creates `dist/`, and `npm start` serves the built app + API.

## Responsible use

Demo inputs remain in memory. AI inputs go only to the provider configured by the user and only after an explicit click. This is sales decision support: do not use protected traits, do not automatically reject people, and keep the final decision human-reviewed.

MIT — built by [Jamil Darwish](https://jamildarwish.com/).
