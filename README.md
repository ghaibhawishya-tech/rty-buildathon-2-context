# FRAME / SHIFT — roadtoycmu

**Track 03 · Video generation** · Team Context: Bhawishya Ghai, Aanya Jain, Bhanu Uday Anand.

A local motion studio where Codex writes a short scene program, the harness checks it, and ElevenLabs can narrate the resulting animated film.

**Public live link:** Not deployed. **Demo video:** Not recorded. A local demo is not a public submission.

## Run the demo

Requires Node.js 20+, a modern Chrome or Edge browser, and the Codex CLI installed and signed in. From this folder:

```sh
npm install
npm start
```

Open the printed `localhost` URL. Click **Let Codex direct**, review the three scenes, then **Approve & render**. Codex runs in an ephemeral read-only session and returns a constrained JSON motion program; the app interprets that program and does not execute model-generated JavaScript. The video is a motion-typography animation, not generated live-action footage.

### Add a natural voice

The ElevenLabs API key is not included. Set `ELEVENLABS_API_KEY` in the environment used to start the server, and restart the app. For example, enter the following into your own terminal, replacing the placeholder locally (do not paste your key into chat or commit it):

```sh
export ELEVENLABS_API_KEY='your-key-here'
npm start
```

Optionally set `ELEVENLABS_VOICE_ID` to a voice you have permission to use. The default is ElevenLabs' George voice (`JBFqnCBsd6RMkjVDRZzb`). Review or edit the narration script, click **Generate voice** (this uses ElevenLabs credits), then render. The voice is mixed into the downloaded WebM. Without a key the voice button is disabled and silent video remains available. A live ElevenLabs call has not been tested in this workspace because no key is configured.

## Harness and differentiation

- **Codex as director:** the model writes a three-scene program: copy, narration, entrance movement and a visual motif. Each scene can move and behave differently. The **creative direction** and the scene instructions are visible in the studio.
- **Tools and loop:** input guard → Codex → schema/length validation → one repair attempt if needed → human review → canvas renderer → optional ElevenLabs voice tool → local audio/video mux. The model cannot run generated code through this renderer. Codex itself runs with a read-only sandbox.
- **Memory:** the brief, selected style, treatment and activity trace are saved in browser local storage. Changing the brief or style invalidates the previous treatment. Audio is kept only for the current page session.
- **Consent and guardrails:** users explicitly start Codex and voice generation; voice generation may spend credits. Neither video nor brief is published automatically. The local server binds to localhost and rejects cross-origin calls. The input keyword guard and model instructions are limited and do not replace human review; they cannot guarantee detection of every harmful request or factual error. Don't enter private information without consent.
- **Honest fallback:** if Codex isn't installed, the app labels its deterministic template as an offline demo. A missing ElevenLabs key disables voice generation rather than pretending it worked.

## Validation

`npm test` checks plan repair, scene validation, limited identity-neutral guard cases, and the ElevenLabs client adapter with a mock. These tests do not establish the absence of bias or prove a live ElevenLabs API call succeeds. `npm run build` builds the frontend. Dependencies: Vite, ElevenLabs JavaScript SDK, Codex CLI, and browser Canvas, Web Audio and MediaRecorder APIs.

The original `RTY-BRIEF.md` and `START.md` are preserved. Registration, repository visibility, public live link, public demo video, and eligibility timing need separate confirmation.
