import Link from "next/link";
import { notFound } from "next/navigation";
import { tests } from "@/lib/content";
export const dynamicParams = false;
export const generateStaticParams = () => tests.map((t) => ({ id: t.id }));
export default async function TestPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = tests.find((x) => x.id === id);
  if (!t) notFound();
  return (
    <div className="mx-auto max-w-2xl">
      <Link className="underline" href="/testing">Back to all tests</Link>
      <h1 className="mt-3">{t.name}</h1>
      <p>A test can help you notice how you are doing. It is not a diagnosis.</p>
      {t.src ? (
        <>
          <p className="mt-4"><a className="underline" href={t.src} target="_blank" rel="noopener noreferrer">Open the test in a new tab</a> if it does not load below.</p>
          <iframe title={t.name} src={t.src} className="card mt-4 h-[75vh] w-full" />
        </>
      ) : (
        <div className="mt-4 rounded-xl border-2 border-dashed border-teal bg-white p-10 text-center">This test is coming soon.</div>
      )}
      <p className="mt-4">Feeling unsafe or overwhelmed? <Link className="underline" href="/help">Get help now</Link></p>
    </div>
  );
}
