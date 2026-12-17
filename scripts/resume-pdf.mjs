// Prints the three résumé versions to public/: /resume to resume.pdf, and the unlisted /resume/backend and
// /resume/full-stack to resume-backend.pdf and resume-full-stack.pdf. Honors the print stylesheet's
// `@page { size: A4 }` and forces light mode, neither of which `agent-browser pdf` does. Serve the production build
// first; the argument is its origin (default http://localhost:3000).
import { chromium } from "@playwright/test";

const origin = (process.argv[2] ?? "http://localhost:3000").replace(/\/resume.*$/, "").replace(/\/$/, "");
const versions = [
  ["/resume", "public/resume.pdf"],
  ["/resume/backend", "public/resume-backend.pdf"],
  ["/resume/full-stack", "public/resume-full-stack.pdf"],
];
const browser = await chromium.launch();
const page = await browser.newPage({ colorScheme: "light" });
for (const [path, file] of versions) {
  await page.goto(origin + path, { waitUntil: "networkidle" });
  await page.pdf({ path: file, preferCSSPageSize: true, printBackground: true, tagged: true });
  console.log(`Saved ${file} from ${origin + path}`);
}
await browser.close();
