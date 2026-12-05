# Jev routing experiment

This experiment tests whether TypeSafe's Jev model can give the portfolio guide
a more context-aware conversational stance than its current keyword heuristic.
It does not change production behavior.

## Hypothesis

The response model will sound less canned when it receives a small typed brief
describing the visitor's goal, the most useful conversational move, and whether
the latest message depends on prior conversation context.

Jev supplies judgments, not facts or prose. The canonical identity and approved
profile remain the only sources for claims about Joel. Existing deterministic
safety rules and output validation remain authoritative.

## Route shape

One System One request evaluates three independent questions over the same
structured conversation state:

- `intent` — a Choice among work, perspective, fit, collaboration, logistics,
  boundary, and unclear goals.
- `move` — a Choice among direct evidence, principle and implication, concrete
  story, fit translation, tradeoff, clarification, and boundary handoff.
- `continuity_required` — a Noul estimating whether the latest message depends
  on, challenges, or requests an extension of something already said.

The questions and their complete criteria live in
`scripts/evals/jev-routing.mjs`. Synthetic single- and multi-turn fixtures live
in `scripts/evals/jev-routing-cases.json`.

## Run it

Validate the fixtures and measure the existing keyword baseline without making
any network request:

```sh
npm run eval:jev-routing
```

Run Jev when a server-side key is available:

```sh
TYPESAFE_API_KEY=... npm run eval:jev-routing -- --live
```

Use `--limit 3` for a small connectivity check. The live run writes ignored
artifacts to `tmp-evals/jev-routing/report.md` and `results.json`.
Use `--runs 3` to measure whether the same cases route consistently.

## Test the conversation side by side

The localhost-only comparison lab keeps three independent histories:

- **Current** — the production prompt and full alias list.
- **Improved** — aliases removed from the runtime pack, with explicit synthesis
  and conversational-continuity rules.
- **Jev-guided** — the Improved treatment plus a confidence-gated conversation
  brief containing Jev's intent, response move, and continuity judgment.

The lab is a standalone Node server under `scripts/lab`; it does not add a
public Next.js route or alter the production Pages Function. It reads supported
secrets from the ignored `.dev.vars` file. Use a rotated TypeSafe key and either
a Moonshot key or the existing authenticated AI Gateway configuration:

```dotenv
TYPESAFE_API_KEY="replace-with-a-rotated-key"
MOONSHOT_API_KEY="replace-with-a-local-model-key"
```

Then run:

```sh
npm run lab:collaborate
```

Open `http://127.0.0.1:8793`. Use synthetic questions only. Each turn makes
three generation calls and one TypeSafe call; no conversations or ratings are
written to disk. “Copy session” copies the current experiment to the clipboard
when a result is worth retaining.

## Decision gates

Routing should not enter the production request path until:

1. Intent and move choices are reviewed across all fixtures, including
   ambiguous and multi-turn cases.
2. Side-by-side generated answers show a noticeable improvement in specificity,
   conversational continuity, and non-repetition over both the current prompt
   and an alias-free prompt baseline.
3. Added latency and cost are measured and acceptable.
4. Failure, timeout, or low-confidence results fall back to a neutral brief and
   never block the conversation.
5. Privacy copy accounts for the additional processor before any visitor
   transcript is sent to TypeSafe. Production telemetry stores only route,
   confidence, latency, and outcome—not conversation text.

Confidence thresholds are deliberately not fixed yet. They must be calibrated
against this guide's cases rather than copied from a general example.

## Possible production integration

If the experiment succeeds, the Pages Function would call Jev after request
validation and before response generation. The resulting conversation brief
would be clearly marked as routing metadata, never evidence. Deterministic
policy checks would remain in code, and a short timeout or API failure would
preserve today's behavior.
