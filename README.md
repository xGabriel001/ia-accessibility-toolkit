# IA Accessibility Toolkit

A tiny, dependency-free JavaScript helper for spotting common readability and accessibility issues in AI-generated text.

## What it checks

- Sentences longer than a configurable word limit
- Paragraphs with too many sentences
- Vague Markdown link labels such as “click here” or “saiba mais”

It returns a simple score and actionable issue list. The score is a rough indicator, not a WCAG conformance result. It does not replace editorial review, semantic HTML checks, keyboard testing, or screen-reader testing.

## Use

Requires Node.js 18 or newer.

```js
import { reviewText } from "ia-accessibility-toolkit";

const result = reviewText("Your AI-generated answer goes here.", {
  maxSentenceWords: 28,
  maxParagraphSentences: 5
});

console.log(result.score);  // 0–100 heuristic
console.log(result.issues); // actionable findings
```

Try the included example with `npm run demo`.

## Contributing

Issues and pull requests are welcome. Keep checks understandable and explicit about their limitations.

## License

MIT. See [LICENSE](LICENSE).
