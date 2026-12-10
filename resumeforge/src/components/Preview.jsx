import { forwardRef, useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { FONTS, SPACING } from "../store/designSlice";
import Professional from "./templates/Professional";
import Minimalist from "./templates/Minimalist";
import Modern from "./templates/Modern";

const TEMPLATES = { professional: Professional, minimalist: Minimalist, modern: Modern };
export const A4_W = 794; // px at 96dpi
export const A4_H = 1123;

// The A4 sheet is always rendered at full size; the wrapper only scales it for display.
const Preview = forwardRef(function Preview(_, sheetRef) {
  const resume = useSelector((s) => s.resume);
  const design = useSelector((s) => s.design);
  const box = useRef(null);
  const [scale, setScale] = useState(0.7);

  useEffect(() => {
    const el = box.current;
    const ro = new ResizeObserver(() => setScale(Math.min(1, (el.clientWidth - 8) / A4_W)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const Tpl = TEMPLATES[design.template];
  const style = {
    "--accent": design.color,
    "--gap": SPACING[design.spacing],
    fontFamily: FONTS[design.font],
    fontSize: `${design.fontSize}pt`,
    width: A4_W,
    minHeight: A4_H,
  };

  return (
    <div className="preview-box" ref={box}>
      <div style={{ width: A4_W * scale, height: A4_H * scale, overflow: "visible" }}>
        <div id="sheet-scaler" style={{ transform: `scale(${scale})`, transformOrigin: "top left", width: A4_W }}>
          <div id="resume-sheet" ref={sheetRef} className="sheet" style={style}>
            <Tpl data={resume} />
          </div>
        </div>
      </div>
    </div>
  );
});

export default Preview;
