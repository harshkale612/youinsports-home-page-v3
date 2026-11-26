/** A headline whose closing full stop is set in the accent blue, as across the site. */
export function Sentence({ text }: { text: string }) {
  if (!text.endsWith(".")) return text;
  return (
    <>
      {text.slice(0, -1)}
      <span className="text-accent">.</span>
    </>
  );
}
