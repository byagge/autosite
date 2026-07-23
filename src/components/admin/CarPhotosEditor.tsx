"use client";

import { useRef, useState } from "react";
import {
  GripVertical,
  Star,
  Trash2,
  Link2,
  Upload,
  ImagePlus,
} from "lucide-react";
import { cn } from "@/lib/utils";

type CarPhotosEditorProps = {
  photos: string[];
  onChange: (photos: string[]) => void;
};

export function CarPhotosEditor({ photos, onChange }: CarPhotosEditorProps) {
  const [urlInput, setUrlInput] = useState("");
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const addUrl = () => {
    const url = urlInput.trim();
    if (!url) return;
    if (photos.includes(url)) {
      setError("This photo is already in the gallery");
      return;
    }
    setError("");
    onChange([...photos, url]);
    setUrlInput("");
  };

  const uploadFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    setUploading(true);
    setError("");
    const next = [...photos];

    try {
      for (const file of Array.from(files)) {
        const form = new FormData();
        form.append("file", file);
        const res = await fetch("/api/admin/upload", {
          method: "POST",
          body: form,
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error ?? "Upload failed");
        if (json.url && !next.includes(json.url)) next.push(json.url);
      }
      onChange(next);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const removeAt = (index: number) => {
    onChange(photos.filter((_, i) => i !== index));
  };

  const makePrimary = (index: number) => {
    if (index === 0) return;
    const next = [...photos];
    const [item] = next.splice(index, 1);
    next.unshift(item);
    onChange(next);
  };

  const move = (from: number, to: number) => {
    if (to < 0 || to >= photos.length || from === to) return;
    const next = [...photos];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    onChange(next);
  };

  return (
    <div>
      <div className="mb-2 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
        <span className="text-xs font-bold uppercase tracking-wide text-gray-400">
          Photos
        </span>
        <span className="text-[11px] text-gray-400">
          First photo = cover · drag to reorder
        </span>
      </div>

      {photos.length === 0 ? (
        <div className="mb-3 flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-4 py-10 text-center">
          <ImagePlus className="mb-2 h-8 w-8 text-gray-300" />
          <p className="text-sm font-semibold text-gray-500">No photos yet</p>
          <p className="mt-1 text-xs text-gray-400">
            Upload files or paste an image link below
          </p>
        </div>
      ) : (
        <div className="mb-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {photos.map((url, index) => (
            <div
              key={`${url}-${index}`}
              draggable
              onDragStart={() => setDragIndex(index)}
              onDragEnd={() => {
                setDragIndex(null);
                setOverIndex(null);
              }}
              onDragOver={(e) => {
                e.preventDefault();
                setOverIndex(index);
              }}
              onDrop={(e) => {
                e.preventDefault();
                if (dragIndex !== null) move(dragIndex, index);
                setDragIndex(null);
                setOverIndex(null);
              }}
              className={cn(
                "group relative overflow-hidden rounded-2xl border bg-white shadow-sm transition",
                index === 0 ? "border-brand ring-2 ring-brand/20" : "border-gray-100",
                overIndex === index && dragIndex !== index && "ring-2 ring-brand",
                dragIndex === index && "opacity-60",
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={url}
                alt=""
                className="aspect-[4/3] w-full object-cover"
                draggable={false}
              />

              <div className="absolute inset-x-0 top-0 flex items-start justify-between p-1.5">
                <span className="flex h-7 w-7 cursor-grab items-center justify-center rounded-lg bg-black/50 text-white active:cursor-grabbing">
                  <GripVertical className="h-4 w-4" />
                </span>
                {index === 0 ? (
                  <span className="rounded-full bg-brand px-2 py-1 text-[10px] font-extrabold uppercase text-white">
                    Cover
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => makePrimary(index)}
                    title="Set as cover"
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/50 text-white transition hover:bg-brand sm:h-7 sm:w-7 sm:opacity-0 sm:group-hover:opacity-100"
                  >
                    <Star className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => removeAt(index)}
                className="absolute bottom-1.5 right-1.5 flex h-8 w-8 items-center justify-center rounded-lg bg-black/50 text-white transition hover:bg-red-500 sm:h-7 sm:w-7 sm:opacity-0 sm:group-hover:opacity-100"
                title="Remove"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="space-y-2 rounded-2xl border border-gray-100 bg-gray-50 p-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-[13px] font-semibold text-gray-700 shadow-sm ring-1 ring-gray-200 transition hover:border-brand hover:text-brand disabled:opacity-50"
          >
            <Upload className="h-4 w-4" />
            {uploading ? "Uploading…" : "Upload photos"}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => uploadFiles(e.target.files)}
          />
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative min-w-0 flex-1">
            <Link2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addUrl();
                }
              }}
              placeholder="Or paste image link…"
              className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
          </div>
          <button
            type="button"
            onClick={addUrl}
            className="shrink-0 rounded-xl bg-brand px-4 py-2.5 text-[13px] font-bold text-white transition hover:bg-brand-dark"
          >
            Add
          </button>
        </div>

        {error && (
          <p className="text-sm font-semibold text-red-500">{error}</p>
        )}
      </div>
    </div>
  );
}
