import { NextResponse } from "next/server";
import { readCollection } from "@/lib/db";
import type { Review } from "@/data/reviews";

export async function GET() {
  await new Promise((r) => setTimeout(r, 40));
  const data = await readCollection<Review[]>("reviews");
  return NextResponse.json({ data });
}
