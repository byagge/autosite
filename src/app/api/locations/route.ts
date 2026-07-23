import { NextResponse } from "next/server";
import { readCollection } from "@/lib/db";
import type { Location } from "@/data/locations";

export async function GET() {
  await new Promise((r) => setTimeout(r, 40));
  const data = await readCollection<Location[]>("locations");
  return NextResponse.json({ data });
}
