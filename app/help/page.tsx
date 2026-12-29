const lines: [string, string, [string, string][]][] = [
  ["India", "112", [["Tele-MANAS", "14416"], ["Tele-MANAS", "1800-891-4416"], ["Childline, for children", "1098"]]],
  ["United Kingdom", "999", [["Samaritans", "116 123"], ["Childline, under 19", "0800 1111"]]],
  ["Ireland", "112", [["Samaritans", "116 123"], ["Childline", "1800 66 66 66"]]],
  ["United States", "911", [["Suicide & Crisis Lifeline", "988"]]],
  ["Canada", "911", [["Suicide Crisis Helpline", "988"], ["Kids Help Phone", "1-800-668-6868"]]],
  ["Australia", "000", [["Lifeline", "13 11 14"], ["Kids Helpline, ages 5 to 25", "1800 55 1800"]]],
  ["New Zealand", "111", [["Need to Talk?", "1737"]]],
];
export default function Help() {
  return (
    <>
      <h1>Get help now</h1>
      <p className="mb-6">If you are in danger now, call your emergency number. If you can, tell someone near you. If you are under 18, tell an adult you trust.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {lines.map(([country, sos, list]) => (
          <section key={country} className="card">
            <h2>{country}</h2>
            <p>Emergency: <a className="underline" href={`tel:${sos}`}>{sos}</a></p>
            {list.map(([n, num]) => <p key={num}>{n}: <a className="underline" href={`tel:${num.replace(/[ -]/g, "")}`}>{num}</a></p>)}
          </section>
        ))}
      </div>
    </>
  );
}
