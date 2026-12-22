import { visitSummaryMock as summary } from "./appointments.mockData";

const escapePdfText = (text: string) =>
  text
    .normalize("NFKD")
    .replace(/[–—]/g, "-")
    .replace(/·/g, "|")
    .replace(/°/g, " deg ")
    .replace(/[^\x20-\x7E]/g, "")
    .replace(/([\\()])/g, "\\$1");

/** Builds a small, self-contained PDF and starts a direct browser download. */
export function downloadVisitSummaryPdf() {
  const lines = [
    ["ALTIMED PATIENT PORTAL", 17, true],
    ["Visit summary", 15, true],
    [summary.title, 13, true],
    [`Date: ${summary.date}`, 10, false],
    [`Provider: ${summary.provider}`, 10, false],
    [`Where: ${summary.location}`, 10, false],
    ["", 10, false],
    ["What we found", 11, true],
    [summary.finding, 10, false],
    ["", 10, false],
    ["Your vitals", 11, true],
    [summary.vitals, 10, false],
    ["", 10, false],
    ["What we did", 11, true],
    ...summary.actions.map((item) => [`- ${item}`, 10, false] as const),
    ["", 10, false],
    ["Your plan", 11, true],
    ...summary.plan.map((item) => [`- ${item}`, 10, false] as const),
    ["", 10, false],
    ["Follow-up", 11, true],
    [summary.followUp, 10, false],
  ] as const;

  let y = 755;
  const commands = lines
    .map(([text, size, bold]) => {
      if (!text) {
        y -= 8;
        return "";
      }
      const command = `BT /${bold ? "F2" : "F1"} ${size} Tf 48 ${y} Td (${escapePdfText(text)}) Tj ET`;
      y -= bold ? 28 : 22;
      return command;
    })
    .join("\n");
  const stream = `${commands}\n`;
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    `<< /Length ${new TextEncoder().encode(stream).length} >>\nstream\n${stream}endstream`,
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(new TextEncoder().encode(pdf).length);
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xrefOffset = new TextEncoder().encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const url = URL.createObjectURL(new Blob([pdf], { type: "application/pdf" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "visit-summary-sep-02-2026.pdf";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
