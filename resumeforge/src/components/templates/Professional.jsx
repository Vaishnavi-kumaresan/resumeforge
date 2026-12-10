import { Bullets, contactList } from "./shared";

export default function Professional({ data }) {
  const { personal: p, skills, experience, education } = data;
  return (
    <div className="tpl-pro">
      <header>
        <h1>{p.fullName || "Your Name"}</h1>
        {p.title && <div className="role">{p.title}</div>}
        <div className="contact">{contactList(p).map((c) => <span key={c}>{c}</span>)}</div>
      </header>
      <main>
        {p.summary && <section><h3>Profile</h3><p>{p.summary}</p></section>}
        {experience.length > 0 && (
          <section><h3>Experience</h3>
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
          <section><h3>Education</h3>
            {education.map((e) => (
              <div className="entry" key={e.id}>
                <div className="row"><strong>{e.degree}</strong><span className="dates">{[e.start, e.end].filter(Boolean).join(" – ")}</span></div>
                <div className="sub">{e.school}</div>
              </div>
            ))}
          </section>
        )}
        {skills.some((s) => s.name) && (
          <section><h3>Skills</h3>
            <div className="chips">{skills.filter((s) => s.name).map((s) => <span key={s.id}>{s.name}</span>)}</div>
          </section>
        )}
      </main>
    </div>
  );
}
