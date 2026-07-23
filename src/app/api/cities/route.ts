import { NextResponse } from "next/server";
import { readCollection } from "@/lib/db";
import type { City } from "@/data/cities";

export async function GET() {
  await new Promise((r) => setTimeout(r, 40));
  const data = await readCollection<City[]>("cities");
  return NextResponse.json({ data });
}
