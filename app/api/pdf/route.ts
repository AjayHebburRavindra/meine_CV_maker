import { NextRequest, NextResponse } from "next/server";
import type { CvData, Language } from "@/lib/cvTypes";
import { renderFullHtml } from "@/lib/renderCvHtml";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const payload = (await request.json()) as { data?: CvData; language?: Language };
    if (!payload.data || !payload.language) {
      return NextResponse.json({ error: "Missing CV data or language." }, { status: 400 });
    }

    const { chromium } = await import("playwright");
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 1240, height: 1754 }, deviceScaleFactor: 1 });
    await page.setContent(renderFullHtml(payload.data, payload.language), { waitUntil: "networkidle" });
    const pdf = await page.pdf({
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: "0", right: "0", bottom: "0", left: "0" }
    });
    await browser.close();

    const fileName = `${payload.data.personal.name.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "")}-${payload.language}.pdf`;
    return new NextResponse(pdf, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${fileName}"`,
        "Cache-Control": "no-store"
      }
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown PDF error";
    return NextResponse.json(
      {
        error: "PDF export failed.",
        details: message,
        fix: "Run: npm run pdf:install  OR  npx playwright install chromium. Then restart npm run dev."
      },
      { status: 500 }
    );
  }
}
