/** Questions and short answers, all open. `title` heads the list. */
export function Questions({
  id,
  title,
  intro,
  items,
}: {
  id?: string;
  title: string;
  intro?: React.ReactNode;
  items: { question: string; answer: React.ReactNode }[];
}) {
  return (
    <section className="wrap pad questions" id={id}>
      <h2>{title}</h2>
      {intro}
      <div className="ledger">
        {items.map(({ question, answer }) => (
          <div key={question} className="index">
            <h3>{question}</h3>
            <div>{answer}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
