const VAGUE_LINK_LABELS = new Set(["aqui", "clique aqui", "saiba mais", "leia mais", "veja mais", "here", "click here", "learn more", "read more"]);
function countWords(text) { return (text.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) ?? []).length; }

/** Lightweight readability/accessibility checks for AI-generated plain text. */
export function reviewText(text, options = {}) {
  if (typeof text !== "string") throw new TypeError("text must be a string");
  const maxSentenceWords = options.maxSentenceWords ?? 28;
  const maxParagraphSentences = options.maxParagraphSentences ?? 5;
  const issues = [];
  const paragraphs = text.split(/\n\s*\n/u).map((part) => part.trim()).filter(Boolean);
  for (const sentence of text.match(/[^.!?]+[.!?]+|[^.!?]+$/gu) ?? []) {
    const trimmed = sentence.trim();
    if (countWords(trimmed) > maxSentenceWords) issues.push({ code: "long-sentence", message: "Sentence has more than " + maxSentenceWords + " words; consider splitting it.", excerpt: trimmed.slice(0, 140) });
  }
  paragraphs.forEach((paragraph, index) => {
    const sentenceCount = (paragraph.match(/[.!?]+(?:\s|$)/gu) ?? []).length || 1;
    if (sentenceCount > maxParagraphSentences) issues.push({ code: "long-paragraph", message: "Paragraph " + (index + 1) + " has " + sentenceCount + " sentences; consider breaking it up." });
  });
  for (const markdownLink of text.match(/\[([^\]]+)\]\([^)]+\)/gu) ?? []) {
    const label = markdownLink.slice(1, markdownLink.indexOf("]")).trim().toLocaleLowerCase();
    if (VAGUE_LINK_LABELS.has(label)) issues.push({ code: "vague-link", message: "Link text “" + label + "” does not explain its destination; use a descriptive label." });
  }
  return { score: Math.max(0, 100 - issues.length * 12), issues };
}
