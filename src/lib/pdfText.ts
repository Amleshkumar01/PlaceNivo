// Browser-only PDF text extraction. Imported dynamically so pdf.js (~1 MB)
// loads only when a user actually picks a PDF.

export const MAX_PDF_BYTES = 5 * 1024 * 1024;
const MAX_PAGES = 10;

type TextItem = { str: string; hasEOL?: boolean; transform: number[] };

export async function extractPdfText(file: File): Promise<{ text: string; pages: number }> {
  const pdfjs = await import("pdfjs-dist");
  if (!pdfjs.GlobalWorkerOptions.workerSrc) {
    pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
  }

  const data = new Uint8Array(await file.arrayBuffer());
  const task = pdfjs.getDocument({ data });
  try {
    const doc = await task.promise;
    const pages = Math.min(doc.numPages, MAX_PAGES);
    const out: string[] = [];
    for (let i = 1; i <= pages; i++) {
      const page = await doc.getPage(i);
      const content = await page.getTextContent();
      let line = "";
      let lastY: number | null = null;
      for (const raw of content.items) {
        if (!("str" in raw)) continue;
        const item = raw as TextItem;
        const y = item.transform[5];
        // A clear change in baseline means a new line, even without an EOL flag.
        if (lastY !== null && Math.abs(y - lastY) > 2 && line.trim()) {
          out.push(line.trimEnd());
          line = "";
        }
        line += item.str;
        lastY = y;
        if (item.hasEOL) {
          if (line.trim()) out.push(line.trimEnd());
          line = "";
        }
      }
      if (line.trim()) out.push(line.trimEnd());
      out.push("");
      page.cleanup();
    }
    const text = out
      .join("\n")
      .replace(/[ \t]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
    return { text, pages: doc.numPages };
  } finally {
    await task.destroy();
  }
}
