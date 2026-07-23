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

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ collection: string; id: string }> },
) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  const { collection, id } = await params;
  if (!isCollection(collection)) {
    return NextResponse.json({ error: "Unknown collection" }, { status: 404 });
  }

  const item = (await request.json()) as Entity;
  const items = await readCollection<Entity[]>(collection);
  const idx = items.findIndex((x) => x.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  items[idx] = { ...item, id };
  await writeCollection(collection, items);
  return NextResponse.json({ data: items[idx] });
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ collection: string; id: string }> },
) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  const { collection, id } = await params;
  if (!isCollection(collection)) {
    return NextResponse.json({ error: "Unknown collection" }, { status: 404 });
  }

  const items = await readCollection<Entity[]>(collection);
  const next = items.filter((x) => x.id !== id);
  if (next.length === items.length) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  await writeCollection(collection, next);
  return NextResponse.json({ ok: true });
}
