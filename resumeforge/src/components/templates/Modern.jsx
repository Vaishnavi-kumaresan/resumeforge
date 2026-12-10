import { Bullets, contactList } from "./shared";

export default function Modern({ data }) {
  const { personal: p, skills, experience, education } = data;
  return (
    <div className="tpl-mod">
      <aside>
        <h1>{p.fullName || "Your Name"}</h1>
        {p.title && <div className="role">{p.title}</div>}
        <h3>Contact</h3>
        <ul className="plain">{contactList(p).map((c) => <li key={c}>{c}</li>)}</ul>
        {skills.some((s) => s.name) && (
          <>
            <h3>Skills</h3>
            <ul className="plain">{skills.filter((s) => s.name).map((s) => <li key={s.id}>{s.name}</li>)}</ul>
          </>
        )}
      </aside>
      <main>
        {p.summary && <section><h2>Profile</h2><p>{p.summary}</p></section>}
        {experience.length > 0 && (
          <section><h2>Experience</h2>
            {experience.map((j) => (
              <div className="entry" key={j.id}>
                <div className="row"><strong>{j.role}</strong><span className="dates">{[j.start, j.end].filter(Boolean).join(" – ")}</span></div>
                <div className="sub">{j.company}</div>
                <Bullets text={j.description} />
              </div>
            ))}
          </section>
        )}
        {education.length > 0 && (
          <section><h2>Education</h2>
            {education.map((e) => (
              <div className="entry" key={e.id}>
                <div className="row"><strong>{e.degree}</strong><span className="dates">{[e.start, e.end].filter(Boolean).join(" – ")}</span></div>
                <div className="sub">{e.school}</div>
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
