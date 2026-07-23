import { NextResponse } from "next/server";
import {
  ARRAY_COLLECTIONS,
  readCollection,
  writeCollection,
  type CollectionName,
} from "@/lib/db";
import { requireAdmin } from "@/lib/admin/guard";

type Entity = { id: string };

function isCollection(name: string): name is CollectionName {
  return (ARRAY_COLLECTIONS as string[]).includes(name);
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ collection: string }> },
) {
  const denied = requireAdmin(_request);
  if (denied) return denied;

  const { collection } = await params;
  if (!isCollection(collection)) {
    return NextResponse.json({ error: "Unknown collection" }, { status: 404 });
  }

  const data = await readCollection(collection);
  return NextResponse.json({ data });
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ collection: string }> },
) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  const { collection } = await params;
  if (!isCollection(collection)) {
    return NextResponse.json({ error: "Unknown collection" }, { status: 404 });
  }

  const item = (await request.json()) as Entity;
  if (!item?.id) {
    return NextResponse.json({ error: "id is required" }, { status: 400 });
  }

  const items = await readCollection<Entity[]>(collection);
  if (items.some((x) => x.id === item.id)) {
    return NextResponse.json({ error: "ID already exists" }, { status: 409 });
  }

  items.push(item);
  await writeCollection(collection, items);
  return NextResponse.json({ data: item }, { status: 201 });
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ collection: string }> },
) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  const { collection } = await params;
  if (!isCollection(collection)) {
    return NextResponse.json({ error: "Unknown collection" }, { status: 404 });
  }

  const items = (await request.json()) as Entity[];
  if (!Array.isArray(items)) {
    return NextResponse.json({ error: "Expected array" }, { status: 400 });
  }

  await writeCollection(collection, items);
  return NextResponse.json({ data: items });
}
