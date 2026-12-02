# FRAME / SHIFT — roadtoycmu

**Track 03 · Video generation** · Team Context: Bhawishya Ghai, Aanya Jain, Bhanu Uday Anand.

FRAME / SHIFT turns a short creative brief into a three-scene animated typography film. Choose a visual template, review the treatment, approve a local render, and download a 9-second WebM.

**Live link:** Not deployed yet. **Demo video:** Not recorded yet. These are required for submission; a localhost link is not public.

## Run

Requires Node.js 20+ and a modern Chrome or Edge browser.

```sh
npm install
npm start
```

Open the URL printed in the terminal. Without a key, the app clearly labels its deterministic template planner **offline demo**. It still renders a real video, but it is not AI planning.

For the AI harness, set `OPENAI_API_KEY` in the server environment before running `npm start`; optionally set `OPENAI_MODEL` (default `gpt-4o-mini`). The UI identifies model mode and warns that planning sends the brief to the provider and may incur charges. Do not commit keys. This model integration requires a valid API key and has not been verified without one.

## The harness

- **Model:** AI planning proposes three scenes as structured JSON. The offline fallback is explicitly identified as a template, not an AI agent.
- **Tools:** brief guard, structured plan validator, browser canvas renderer and WebM recorder. The video is animated typography, not generated live-action footage or an editor for uploaded footage. There is no audio.
- **Memory:** brief, selected template and latest treatment are stored in browser local storage. A new page session retains the brief and template; generation is repeated for a new treatment.
- **Loop:** the server validates scene count and text length. If a model response fails validation or parsing, it sends feedback and retries once; after two failures it stops instead of silently inventing a result.
- **Guardrails:** user approval precedes the paid model call and local rendering. There is no publishing, scraping, uploading media, or automatic spending. A small keyword check blocks some impersonation and non-consensual requests; this is not comprehensive safety moderation. The model is instructed not to invent claims, infer protected traits, or use stereotypes. Users must review the plan before rendering; the system cannot verify every factual claim or detect every harmful request.
- **Privacy:** demo mode does not send the brief to a model. AI mode sends the brief to the configured model provider. Local storage is device-specific.

## Checks

`npm test` checks retry behavior, plan validation, demo labeling, and that several identity variations are not blocked differently by the simple guard. This is a limited guard test, not proof of absence of bias. `npm run build` checks the frontend build. Dependencies: Vite; browser Canvas/MediaRecorder APIs; optional OpenAI API.

The supplied `RTY-BRIEF.md` and original `START.md` are preserved. Registration, repository visibility, public live link, public demo video and eligibility timing must be confirmed separately.
