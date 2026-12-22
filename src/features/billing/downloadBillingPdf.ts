import type { BillingInvoice } from "./billing.types";

function pdfEscape(text: string) {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)")
    .replace(/[^\x20-\x7E]/g, " ");
}
export function downloadBillingPdf(invoice: BillingInvoice) {
  const lines = [
    `${invoice.kind} ${invoice.id}`,
    "Crystal Urgent Care",
    "Marisol Vega - MRN 100319",
    `Service: ${invoice.service}`,
    `Visit: ${invoice.visit}`,
    `Amount: $${invoice.amount.toFixed(2)}`,
    `Status: ${invoice.status}`,
    `Issued: ${invoice.issued}`,
    invoice.due
      ? `Due: ${invoice.due}`
      : `Payment: ${invoice.payment ?? "Paid"}`,
  ];
  const stream = `BT /F1 12 Tf 54 760 Td 18 TL ${lines.map((line, index) => `${index ? "T* " : ""}(${pdfEscape(line)}) Tj`).join(" ")} ET`;
  const objects = [
    `1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj`,
    `2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj`,
    `3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >> endobj`,
    `4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj`,
    `5 0 obj << /Length ${stream.length} >> stream\n${stream}\nendstream endobj`,
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (const object of objects) {
    offsets.push(pdf.length);
    pdf += `${object}\n`;
  }
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets
    .slice(1)
    .map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`)
    .join(
      "",
    )}trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  const url = URL.createObjectURL(new Blob([pdf], { type: "application/pdf" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${invoice.kind.toLowerCase()}-${invoice.id}.pdf`;
  anchor.click();
  URL.revokeObjectURL(url);
}
