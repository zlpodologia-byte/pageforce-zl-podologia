/** Keep headings sourced from clinic copy even when that copy changes. */
export function ClinicAccent({
  text,
  phrase,
}: {
  text: string;
  phrase: string;
}) {
  const at = text.indexOf(phrase);
  if (at === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <em>{phrase}</em>
      {text.slice(at + phrase.length)}
    </>
  );
}
