export default function Field({ label, value, onChange, textarea, placeholder, type = "text" }) {
  const Tag = textarea ? "textarea" : "input";
  return (
    <label className="field">
      <span>{label}</span>
      <Tag type={textarea ? undefined : type} rows={textarea ? 4 : undefined} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}
