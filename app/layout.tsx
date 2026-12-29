import "./globals.css";
import Header from "@/components/Header";
export const metadata = { title: "Thrive & Flourish", description: "Check in on yourself and work on your career." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Bricolage+Grotesque:wght@600&display=swap" /></head>
      <body>
        <Header />
        <main className="mx-auto max-w-5xl px-4 py-10">{children}</main>
        <footer className="mx-auto max-w-5xl px-4 pb-8">This version has no accounts or tracking and stores nothing you type. <a className="underline" href="/help">Get help now</a></footer>
      </body>
    </html>
  );
}
