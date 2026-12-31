/** One for each group of `token`, in the same order. */
const colors = ["text-app-string", "text-app-number", "text-app-keyword", "text-app-type", "text-app-function"];

const token =
  /("[^"]*")|(\b\d+\b)|(\b(?:async|await|fn|let|mut|match|return|if|else|const|import|from|export|function)\b)|(\b[A-Z][A-Za-z]+\b)|(\b[a-z_]\w*!?(?=\())/g;

/** Colors one line of the examples. It does not know strings or comments over several lines. */
export function Code({ line }: { line: string }) {
  const parts = [];
  let end = 0;
  for (const match of line.matchAll(token)) {
    const kind = match.slice(1).findIndex((text) => text !== undefined);
    parts.push(
      line.slice(end, match.index),
      <span key={match.index} className={colors[kind]}>
        {match[0]}
      </span>,
    );
    end = match.index + match[0].length;
  }
  return (
    <>
      {parts}
      {line.slice(end)}
    </>
  );
}
