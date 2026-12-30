// To add a test: set "src" to its web address (or a file in /public, such as "/tests/stress.html").
export type Test = { id: string; name: string; src: string };
export const tests: Test[] = [
  { id: "anxiety-depression", name: "Anxiety and depression test", src: "https://anxiety-depression-stress-test-production.up.railway.app/" },
  { id: "stress", name: "Stress test", src: "" },
  { id: "cognitive", name: "Cognitive test", src: "" },
  { id: "adhd", name: "ADHD test", src: "https://adhd-screening-production.up.railway.app/" },
  { id: "career", name: "Career test", src: "" },
];
export const nav: { label: string; href: string; items?: [string, string][] }[] = [
  { label: "Home", href: "/" },
  { label: "Find a therapist", href: "/therapists" },
  { label: "Testing", href: "/testing", items: [["All tests", "/testing"], ...tests.filter((t) => t.id !== "career").map((t): [string, string] => [t.name, `/testing/${t.id}`]), ["More tests (coming soon)", "/testing#more"]] },
  { label: "Career coach", href: "/career", items: [["Career test", "/testing/career"], ["Simulated interviews (coming soon)", "/career#interviews"], ["Resume builder", "/career#resume"]] },
  { label: "About us", href: "/about" },
  { label: "Terms and conditions", href: "/terms" },
];
