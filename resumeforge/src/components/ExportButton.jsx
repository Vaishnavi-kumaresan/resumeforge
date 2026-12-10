import { useState } from "react";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { useSelector } from "react-redux";

export default function ExportButton({ targetRef }) {
  const [busy, setBusy] = useState(false);
  const name = useSelector((s) => s.resume.personal.fullName) || "resume";

  async function exportPdf() {
    const el = targetRef.current;
    if (!el) {
      window.alert("Open the Editor or Full preview tab first, then download.");
      return;
    }
    setBusy(true);
    try {
      await document.fonts.ready;
      const canvas = await html2canvas(el, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        // Capture at 100% size even though the on-screen preview is scaled down.
        onclone: (doc) => { doc.getElementById("sheet-scaler").style.transform = "none"; },
      });
      const pdf = new jsPDF({ unit: "pt", format: "a4" });
      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();
      const imgH = (canvas.height * pageW) / canvas.width;
      const img = canvas.toDataURL("image/png");
      let offset = 0;
      // Slice tall resumes across multiple pages.
      do {
        if (offset > 0) pdf.addPage();
        pdf.addImage(img, "PNG", 0, -offset, pageW, imgH);
        offset += pageH;
      } while (offset < imgH - 1);
      pdf.save(`${name.replace(/\s+/g, "_")}_Resume.pdf`);
    } finally {
      setBusy(false);
    }
  }

  return <button type="button" className="primary" onClick={exportPdf} disabled={busy}>{busy ? "Preparing PDF…" : "Download PDF"}</button>;
}
