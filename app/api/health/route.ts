import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ ok: true, app: "Ajay CV Maker", mode: "private-local" });
}
