export default function ArticleProse({
  html,
  nested = false,
}: {
  html: string;
  nested?: boolean;
}) {
  const reading = nested
    ? html.replace(
        /<(\/?)h([2-5])\b/g,
        (_, slash, level) => `<${slash}h${Number(level) + 1}`,
      )
    : html;
  const accessible = reading
    .replace(
      /<table\b/g,
      '<div class="reading-table" role="region" aria-label="Data table" tabindex="0"><table',
    )
    .replace(/<\/table>/g, "</table></div>")
    .replace(/<pre>/g, '<pre tabindex="0">');
  return (
    <div className="prose" dangerouslySetInnerHTML={{ __html: accessible }} />
  );
}
