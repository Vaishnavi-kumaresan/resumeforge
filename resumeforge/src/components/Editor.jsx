import { useDispatch, useSelector } from "react-redux";
import { updatePersonal, addItem, removeItem, updateItem, moveItem } from "../store/resumeSlice";
import Field from "./Field";

function ItemControls({ section, id, index, count }) {
  const d = useDispatch();
  return (
    <div className="item-controls">
      <button type="button" disabled={index === 0} onClick={() => d(moveItem({ section, id, dir: -1 }))}>Move up</button>
      <button type="button" disabled={index === count - 1} onClick={() => d(moveItem({ section, id, dir: 1 }))}>Move down</button>
      <button type="button" className="danger" onClick={() => d(removeItem({ section, id }))}>Remove</button>
    </div>
  );
}

function Section({ title, children, onAdd, addLabel }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {children}
      {onAdd && <button type="button" className="add" onClick={onAdd}>+ {addLabel}</button>}
    </section>
  );
}

export default function Editor() {
  const d = useDispatch();
  const { personal, skills, experience, education } = useSelector((s) => s.resume);
  const set = (field) => (value) => d(updatePersonal({ field, value }));
  const upd = (section, id, field) => (value) => d(updateItem({ section, id, field, value }));

  return (
    <div className="editor">
      <Section title="Personal details">
        <div className="grid2">
          <Field label="Full name" value={personal.fullName} onChange={set("fullName")} />
          <Field label="Job title" value={personal.title} onChange={set("title")} />
          <Field label="Email" type="email" value={personal.email} onChange={set("email")} />
          <Field label="Phone" value={personal.phone} onChange={set("phone")} />
          <Field label="Location" value={personal.location} onChange={set("location")} />
          <Field label="Website or GitHub" value={personal.website} onChange={set("website")} />
        </div>
        <Field label="Summary" textarea value={personal.summary} onChange={set("summary")} />
      </Section>

      <Section title="Skills" onAdd={() => d(addItem("skills"))} addLabel="Add skill">
        <div className="skill-list">
          {skills.map((s, i) => (
            <div className="skill-row" key={s.id}>
              <input aria-label={`Skill ${i + 1}`} value={s.name} placeholder="e.g. React" onChange={(e) => upd("skills", s.id, "name")(e.target.value)} />
              <button type="button" className="danger" onClick={() => d(removeItem({ section: "skills", id: s.id }))} aria-label="Remove skill">×</button>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Work experience" onAdd={() => d(addItem("experience"))} addLabel="Add another job">
        {experience.map((job, i) => (
          <div className="item" key={job.id}>
            <div className="grid2">
              <Field label="Role" value={job.role} onChange={upd("experience", job.id, "role")} />
              <Field label="Company" value={job.company} onChange={upd("experience", job.id, "company")} />
              <Field label="Start" value={job.start} onChange={upd("experience", job.id, "start")} placeholder="2021" />
              <Field label="End" value={job.end} onChange={upd("experience", job.id, "end")} placeholder="Present" />
            </div>
            <Field label="Highlights (one per line)" textarea value={job.description} onChange={upd("experience", job.id, "description")} />
            <ItemControls section="experience" id={job.id} index={i} count={experience.length} />
          </div>
        ))}
        {!experience.length && <p className="empty">No jobs yet. Add your most recent role first.</p>}
      </Section>

      <Section title="Education" onAdd={() => d(addItem("education"))} addLabel="Add education">
        {education.map((ed, i) => (
          <div className="item" key={ed.id}>
            <div className="grid2">
              <Field label="School" value={ed.school} onChange={upd("education", ed.id, "school")} />
              <Field label="Degree" value={ed.degree} onChange={upd("education", ed.id, "degree")} />
              <Field label="Start" value={ed.start} onChange={upd("education", ed.id, "start")} />
              <Field label="End" value={ed.end} onChange={upd("education", ed.id, "end")} />
            </div>
            <ItemControls section="education" id={ed.id} index={i} count={education.length} />
          </div>
        ))}
        {!education.length && <p className="empty">No education added yet.</p>}
      </Section>
    </div>
  );
}
