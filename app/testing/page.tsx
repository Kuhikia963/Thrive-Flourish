import Link from "next/link";
import { tests } from "@/lib/content";
export default function Testing() {
  return (
    <>
      <h1>Check in on yourself</h1>
      <p className="mb-6">Tests can help you notice how you are doing. They are not a diagnosis.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {tests.filter((t) => t.id !== "career").map((t) => (
          <Link key={t.id} href={`/testing/${t.id}`} className="card"><h2>{t.name}</h2><p className="underline">Open</p></Link>
        ))}
        <section id="more" className="card"><h2>More tests</h2><p>Coming soon.</p></section>
      </div>
    </>
  );
}
