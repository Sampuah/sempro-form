import PizZip from "pizzip";
import Docxtemplater from "docxtemplater";
import fs from "node:fs";
import path from "node:path";

interface SemproData {
  nim: string;
  nama: string;
  judulProposal: string;
  pembimbing1: string;
  pembimbing2: string | null;
}

export function generateSemproDoc(data: SemproData) {
  const content = fs.readFileSync(
    path.resolve("templates/form-sempro.docx"),
    "binary",
  );
  const zip = new PizZip(content);
  const doc = new Docxtemplater(zip, { paragraphLoop: true, linebreaks: true });
  doc.render({
    nama: data.nama,
    nim: data.nim,
    judulProposal: data.judulProposal,
    pembimbing1: data.pembimbing1,
    pembimbing2: data.pembimbing2 || "-",
    tanggal: new Date().toLocaleDateString("id-ID"),
  });
  const buf = doc.getZip().generate({ type: "nodebuffer" });
  const outputPath = `output/sempro-${data.nim}.docx`;
  fs.writeFileSync(outputPath, buf);
  return outputPath;
}
