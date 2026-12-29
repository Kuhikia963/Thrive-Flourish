export default function Page() {
  return (
    <>
      <h1>Career coach</h1>
      <div className="grid gap-4">{[["test","Career test","Find career directions that suit your interests."],["interviews","Simulated interviews","Practice interviews are coming soon."],["resume","Resume builder","A guided resume with PDF download. Coming soon."]].map(([id,t,d]) => <section id={id} key={id} className="card"><h2>{t}</h2><p>{d}</p>{id === "test" && <a className="underline" href="/testing/career">Open the career test page</a>}</section>)}</div>
    </>
  );
}
