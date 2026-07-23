"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { CarPhotosEditor } from "@/components/admin/CarPhotosEditor";
import {
  getEditablePhotoList,
  splitPhotoList,
} from "@/lib/carGallery";

export type FieldDef = {
  key: string;
  label: string;
  type?:
    | "text"
    | "number"
    | "boolean"
    | "select"
    | "textarea"
    | "json"
    | "date"
    | "stars"
    | "photos";
  options?: { value: string; label: string }[];
  /** Hide field unless predicate returns true for the current editing item */
  visibleWhen?: (item: Record<string, unknown>) => boolean;
  /** Empty number input clears the value (undefined) instead of 0 */
  optional?: boolean;
  /** Non-editable field (e.g. auto-generated id) */
  readonly?: boolean;
};

type AdminCrudPageProps<T extends { id: string }> = {
  title: string;
  description?: string;
  collection: string;
  columns: {
    key: string;
    label: string;
    render?: (item: T) => React.ReactNode;
  }[];
  fields: FieldDef[];
  newItem: () => T;
};

export function AdminCrudPage<T extends { id: string }>({
  title,
  description,
  collection,
  columns,
  fields,
  newItem,
}: AdminCrudPageProps<T>) {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<T | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const res = await fetch(`/api/admin/${collection}`);
      const json = await res.json();
      if (!cancelled) {
        setItems(json.data ?? []);
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [collection]);

  const openCreate = () => {
    setError("");
    setEditing(newItem());
  };

  const openEdit = (item: T) => {
    setError("");
    setEditing({ ...item });
  };

  const save = async () => {
    if (!editing) return;
    setSaving(true);
    setError("");

    const payload = { ...(editing as T & Record<string, unknown>) };
    if (!payload.forRent) {
      delete payload.rentPricePerDay;
    }
    if (
      payload.oldPrice === undefined ||
      payload.oldPrice === null ||
      payload.oldPrice === "" ||
      Number(payload.oldPrice) <= 0
    ) {
      delete payload.oldPrice;
    }

    const exists = items.some((x) => x.id === editing.id);
    const url = exists
      ? `/api/admin/${collection}/${editing.id}`
      : `/api/admin/${collection}`;
    const method = exists ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      setError(json.error ?? "Save failed");
      setSaving(false);
      return;
    }

    setEditing(null);
    setSaving(false);
    setItems(
      (
        await (await fetch(`/api/admin/${collection}`)).json()
      ).data ?? [],
    );
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this item?")) return;
    await fetch(`/api/admin/${collection}/${id}`, { method: "DELETE" });
    setItems(
      (
        await (await fetch(`/api/admin/${collection}`)).json()
      ).data ?? [],
    );
  };

  const setField = (key: string, value: unknown) => {
    if (!editing) return;
    const next = { ...editing, [key]: value } as T & Record<string, unknown>;
    if (key === "forRent" && value === false) {
      delete next.rentPricePerDay;
    }
    setEditing(next as T);
  };

  const setPhotos = (urls: string[]) => {
    if (!editing) return;
    const { image, gallery } = splitPhotoList(urls);
    setEditing({
      ...editing,
      image,
      gallery,
    } as T);
  };

  const visibleFields = editing
    ? fields.filter((field) =>
        field.visibleWhen
          ? field.visibleWhen(editing as Record<string, unknown>)
          : true,
      )
    : fields;

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-xl font-extrabold text-gray-900 sm:text-2xl">
            {title}
          </h1>
          {description && (
            <p className="mt-1 text-sm text-gray-500">{description}</p>
          )}
        </div>
        <Button onClick={openCreate} className="w-full gap-2 sm:w-auto">
          <Plus className="h-4 w-4" />
          Add new
        </Button>
      </div>

      <div className="overflow-hidden rounded-[20px] border border-gray-100 bg-white shadow-sm">
        {loading ? (
          <p className="p-6 text-sm text-gray-500 sm:p-8">Loading…</p>
        ) : items.length === 0 ? (
          <p className="p-6 text-sm text-gray-500 sm:p-8">No items yet.</p>
        ) : (
          <>
            {/* Mobile cards */}
            <ul className="divide-y divide-gray-100 lg:hidden">
              {items.map((item) => (
                <li key={item.id} className="p-4">
                  <div className="space-y-2.5">
                    {columns.map((col, i) => (
                      <div
                        key={col.key}
                        className={cn(
                          "min-w-0",
                          i === 0 && "text-[15px] font-bold text-gray-900",
                          i > 0 && "text-sm text-gray-600",
                        )}
                      >
                        {i > 0 && (
                          <span className="mb-0.5 block text-[10px] font-bold uppercase tracking-wide text-gray-400">
                            {col.label}
                          </span>
                        )}
                        <div className="break-words">
                          {col.render
                            ? col.render(item)
                            : String(
                                (item as Record<string, unknown>)[col.key] ??
                                  "",
                              )}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(item)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand/10 px-3 py-2.5 text-sm font-semibold text-brand transition active:bg-brand/20"
                    >
                      <Pencil className="h-4 w-4" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(item.id)}
                      className="inline-flex items-center justify-center rounded-xl bg-red-50 px-3 py-2.5 text-red-500 transition active:bg-red-100"
                      aria-label="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            {/* Desktop table */}
            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/80">
                    {columns.map((col) => (
                      <th
                        key={col.key}
                        className="px-4 py-3 text-[11px] font-bold uppercase tracking-wide text-gray-400"
                      >
                        {col.label}
                      </th>
                    ))}
                    <th className="px-4 py-3 text-right text-[11px] font-bold uppercase tracking-wide text-gray-400">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b border-gray-50 transition hover:bg-gray-50/50"
                    >
                      {columns.map((col) => (
                        <td
                          key={col.key}
                          className="px-4 py-3 font-medium text-gray-700"
                        >
                          {col.render
                            ? col.render(item)
                            : String(
                                (item as Record<string, unknown>)[col.key] ??
                                  "",
                              )}
                        </td>
                      ))}
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => openEdit(item)}
                            className="rounded-lg p-2 text-gray-400 transition hover:bg-brand/10 hover:text-brand"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => remove(item.id)}
                            className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4 lg:p-8">
          <div
            className="absolute inset-0 bg-[#0a0a12]/60"
            onClick={() => setEditing(null)}
          />
          <div
            className="relative z-10 flex h-[min(100dvh,100%)] w-full max-w-[min(100vw,760px)] flex-col overflow-hidden rounded-t-[24px] bg-white shadow-2xl sm:h-auto sm:max-h-[min(90vh,880px)] sm:rounded-[24px]"
            style={{
              paddingBottom: "env(safe-area-inset-bottom, 0px)",
            }}
          >
            <div className="flex shrink-0 items-center justify-between border-b border-gray-100 px-4 py-4 sm:px-6 lg:px-8">
              <h2 className="text-lg font-bold text-gray-900">
                {items.some((x) => x.id === editing.id) ? "Edit" : "Create"}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-full p-2.5 text-gray-400 hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="modal-scroll flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7">
              {visibleFields.map((field) =>
                field.type === "photos" ? (
                  <CarPhotosEditor
                    key={`${field.key}-${editing.id}`}
                    photos={getEditablePhotoList(
                      editing as { image?: string; gallery?: string[] },
                    )}
                    onChange={setPhotos}
                  />
                ) : (
                  <FieldInput
                    key={`${field.key}-${editing.id}`}
                    field={field}
                    value={(editing as Record<string, unknown>)[field.key]}
                    onChange={(v) => setField(field.key, v)}
                    resetKey={`${field.key}-${editing.id}`}
                  />
                ),
              )}

              {error && (
                <p className="text-sm font-semibold text-red-500">{error}</p>
              )}
            </div>

            <div className="flex shrink-0 flex-col-reverse gap-2 border-t border-gray-100 px-4 py-4 sm:flex-row sm:justify-end sm:gap-3 sm:px-6 lg:px-8">
              <Button
                variant="ghost"
                onClick={() => setEditing(null)}
                className="w-full sm:w-auto"
              >
                Cancel
              </Button>
              <Button
                onClick={save}
                disabled={saving}
                className="w-full sm:w-auto"
              >
                {saving ? "Saving…" : "Save"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FieldInput({
  field,
  value,
  onChange,
  resetKey,
}: {
  field: FieldDef;
  value: unknown;
  onChange: (v: unknown) => void;
  resetKey?: string;
}) {
  const type = field.type ?? "text";
  const id = field.key;

  if (type === "boolean") {
    return (
      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={Boolean(value)}
          onChange={(e) => onChange(e.target.checked)}
          className="h-4 w-4 rounded border-gray-300 text-brand focus:ring-brand"
        />
        <span className="text-sm font-semibold text-gray-700">{field.label}</span>
      </label>
    );
  }

  if (type === "select") {
    return (
      <div>
        <label
          htmlFor={id}
          className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-gray-400"
        >
          {field.label}
        </label>
        <select
          id={id}
          value={String(value ?? "")}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
        >
          {field.options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  if (type === "textarea" || type === "json") {
    return (
      <JsonOrTextField
        field={field}
        value={value}
        onChange={onChange}
        multiline={type === "json"}
        resetKey={resetKey}
      />
    );
  }

  if (type === "stars") {
    const rating = typeof value === "number" ? value : 0;
    return (
      <div>
        <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-gray-400">
          {field.label}
        </span>
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => onChange(n)}
              className="rounded-lg p-1 transition hover:scale-110"
              aria-label={`${n} stars`}
            >
              <svg
                viewBox="0 0 24 24"
                className={
                  n <= rating
                    ? "h-8 w-8 fill-[#F5B400] text-[#F5B400]"
                    : "h-8 w-8 fill-none text-gray-300"
                }
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </button>
          ))}
          <span className="ml-2 text-sm font-semibold text-gray-500">
            {rating}/5
          </span>
        </div>
      </div>
    );
  }

  if (type === "date") {
    return (
      <div>
        <label
          htmlFor={id}
          className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-gray-400"
        >
          {field.label}
        </label>
        <input
          id={id}
          type="date"
          value={String(value ?? "")}
          onChange={(e) => onChange(e.target.value)}
          readOnly={field.readonly}
          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
        />
      </div>
    );
  }

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-gray-400"
      >
        {field.label}
      </label>
      <input
        id={id}
        type={type === "number" ? "number" : "text"}
        value={value === undefined || value === null ? "" : String(value)}
        readOnly={field.readonly}
        disabled={field.readonly}
        onChange={(e) => {
          if (field.readonly) return;
          if (type === "number") {
            const raw = e.target.value;
            if (field.optional && raw === "") {
              onChange(undefined);
              return;
            }
            onChange(Number(raw));
            return;
          }
          onChange(e.target.value);
        }}
        className={cn(
          "w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20",
          field.readonly
            ? "cursor-not-allowed bg-gray-100 text-gray-500"
            : "bg-gray-50",
        )}
      />
    </div>
  );
}

function JsonOrTextField({
  field,
  value,
  onChange,
  multiline,
  resetKey,
}: {
  field: FieldDef;
  value: unknown;
  onChange: (v: unknown) => void;
  multiline: boolean;
  resetKey?: string;
}) {
  const [text, setText] = useState(() =>
    multiline ? JSON.stringify(value ?? {}, null, 2) : String(value ?? ""),
  );

  return (
    <div key={resetKey}>
      <label
        htmlFor={field.key}
        className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-gray-400"
      >
        {field.label}
      </label>
      <textarea
        id={field.key}
        rows={multiline ? 10 : 3}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          if (multiline) {
            try {
              onChange(JSON.parse(e.target.value));
            } catch {
              /* keep typing */
            }
          } else {
            onChange(e.target.value);
          }
        }}
        className={cn(
          "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20",
          multiline && "font-mono text-xs",
        )}
      />
    </div>
  );
}
