import type { LabOrder } from "./orders.types";
export function downloadLabReport(order: LabOrder) {
  const lines = [
    "ALTIMED LAB REPORT",
    `Order: ${order.name}`,
    `Order number: ${order.code}`,
    `Provider: ${order.provider}`,
    `Ordered: ${order.ordered}`,
    `Collected: ${order.collected || "Pending"}`,
    `Reported: ${order.reported || "Pending"}`,
    ...(order.results ?? []).flatMap((r) => [
      `${r.name}: ${r.value} ${r.unit}`,
      r.rangeLabel,
    ]),
  ];
  const safe = (value: string) =>
    value
      .normalize("NFKD")
      .replace(/[–—]/g, "-")
      .replace(/·/g, "|")
      .replace(/[^\x20-\x7E]/g, "")
      .replace(/([\\()])/g, "\\$1");
  let y = 750;
  const stream =
    lines
      .map((line, index) => {
        const size = index === 0 ? 16 : 10;
        const row = `BT /${index === 0 ? "F2" : "F1"} ${size} Tf 48 ${y} Td (${safe(line)}) Tj ET`;
        y -= index === 0 ? 32 : 22;
        return row;
      })
      .join("\n") + "\n";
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
  objects.forEach((item, index) => {
    offsets.push(new TextEncoder().encode(pdf).length);
    pdf += `${index + 1} 0 obj\n${item}\nendobj\n`;
  });
  const xref = new TextEncoder().encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  const url = URL.createObjectURL(new Blob([pdf], { type: "application/pdf" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${order.id}-lab-report.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
