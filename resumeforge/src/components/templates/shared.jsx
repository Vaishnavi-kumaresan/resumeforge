export const contactList = (p) => [p.email, p.phone, p.location, p.website].filter(Boolean);

export function Bullets({ text }) {
  const lines = (text || "").split("\n").map((l) => l.trim()).filter(Boolean);
  if (!lines.length) return null;
  return <ul>{lines.map((l, i) => <li key={i}>{l}</li>)}</ul>;
}
