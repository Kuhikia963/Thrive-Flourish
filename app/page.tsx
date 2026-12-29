import Link from "next/link";
export default function Home() {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h1>Where would you like to start?</h1>
      <p>Check how you are doing, or take a next step in your studies and work.</p>
      <svg viewBox="0 0 200 90" className="mx-auto my-4 w-full" aria-hidden="true" fill="none" strokeWidth="6" strokeLinecap="round">
        <path d="M100 88V55C100 30 50 40 50 6" stroke="#1F6F68" /><path d="M100 55C100 30 150 40 150 6" transform="translate(0 0)" stroke="#E0A526" />
      </svg>
      <div className="grid grid-cols-2 gap-3">
        <Link href="/testing" className="rounded-xl bg-teal p-4 text-white">Check in on yourself</Link>
        <Link href="/career" className="rounded-xl bg-gold p-4">Work on your career</Link>
      </div>
      <p className="mt-8">Under 18? You can talk to a parent, teacher or another adult you trust about anything here.</p>
    </div>
  );
}
