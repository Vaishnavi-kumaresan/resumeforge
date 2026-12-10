import { Bullets, contactList } from "./shared";

export default function Minimalist({ data }) {
  const { personal: p, skills, experience, education } = data;
  const skillNames = skills.filter((s) => s.name).map((s) => s.name);
  return (
    <div className="tpl-min">
      <header>
        <h1>{p.fullName || "Your Name"}</h1>
        <div className="contact">{[p.title, ...contactList(p)].filter(Boolean).join("  |  ")}</div>
      </header>
      {p.summary && <section><h3>About</h3><div><p>{p.summary}</p></div></section>}
      {experience.length > 0 && (
        <section><h3>Experience</h3>
          <div>
            {experience.map((j) => (
              <div className="entry" key={j.id}>
                <div className="row"><strong>{j.role}{j.company && `, ${j.company}`}</strong><span className="dates">{[j.start, j.end].filter(Boolean).join(" – ")}</span></div>
                <Bullets text={j.description} />
              </div>
            ))}
          </div>
        </section>
      )}
      {education.length > 0 && (
        <section><h3>Education</h3>
          <div>
            {education.map((e) => (
              <div className="entry" key={e.id}>
                <div className="row"><strong>{e.degree}{e.school && `, ${e.school}`}</strong><span className="dates">{[e.start, e.end].filter(Boolean).join(" – ")}</span></div>
              </div>
            ))}
          </div>
        </section>
      )}
      {skillNames.length > 0 && <section><h3>Skills</h3><div><p>{skillNames.join(", ")}</p></div></section>}
    </div>
  );
}
