import { NextResponse } from "next/server";
import { readCollection } from "@/lib/db";
import type { Category } from "@/data/categories";

export async function GET() {
  await new Promise((r) => setTimeout(r, 40));
  const data = await readCollection<Category[]>("categories");
  return NextResponse.json({ data });
}
