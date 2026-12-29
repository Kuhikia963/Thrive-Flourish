export default function Page() {
  return (
    <>
      <h1>About us</h1>
      <div className="grid gap-4">{["Our mission","Our team","Our approach"].map((t) => <section key={t} className="card"><h2>{t}</h2><p>[Placeholder: add your text]</p></section>)}</div>
    </>
  );
}
