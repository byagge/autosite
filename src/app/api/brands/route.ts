import { NextResponse } from "next/server";
import { readCollection } from "@/lib/db";
import type { Brand } from "@/data/brands";

export async function GET() {
  await new Promise((r) => setTimeout(r, 40));
  const data = await readCollection<Brand[]>("brands");
  return NextResponse.json({ data });
}
