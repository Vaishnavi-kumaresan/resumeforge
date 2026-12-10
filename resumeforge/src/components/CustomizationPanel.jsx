import { useDispatch, useSelector } from "react-redux";
import { setDesign, FONTS, SPACING, COLORS } from "../store/designSlice";

export default function CustomizationPanel() {
  const d = useDispatch();
  const design = useSelector((s) => s.design);
  const set = (key) => (value) => d(setDesign({ key, value }));

  return (
    <div className="custom">
      <div className="seg" role="group" aria-label="Template">
        {["professional", "minimalist", "modern"].map((t) => (
          <button key={t} type="button" className={design.template === t ? "on" : ""} onClick={() => set("template")(t)}>
            {t[0].toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>
      <label>Font
        <select value={design.font} onChange={(e) => set("font")(e.target.value)}>
          {Object.keys(FONTS).map((f) => <option key={f}>{f}</option>)}
        </select>
      </label>
      <label>Spacing
        <select value={design.spacing} onChange={(e) => set("spacing")(e.target.value)}>
          {Object.keys(SPACING).map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label>Text size
        <input type="range" min="9" max="12" step="0.5" value={design.fontSize} onChange={(e) => set("fontSize")(Number(e.target.value))} />
      </label>
      <div className="swatches" role="group" aria-label="Accent color">
        {COLORS.map((c) => (
          <button key={c} type="button" aria-label={c} aria-pressed={design.color === c} className={design.color === c ? "sw on" : "sw"} style={{ background: c }} onClick={() => set("color")(c)} />
        ))}
        <input type="color" value={design.color} onChange={(e) => set("color")(e.target.value)} aria-label="Custom color" />
      </div>
    </div>
  );
}
