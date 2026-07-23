import { NextResponse } from "next/server";
import { readCollection } from "@/lib/db";
import type { Car } from "@/data/cars";

export async function GET() {
  await new Promise((r) => setTimeout(r, 40));
  const data = await readCollection<Car[]>("cars");
  return NextResponse.json({ data });
}
