"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import type { BackendRecord } from "@/lib/backend/types";
import type { ResourceConfig } from "@/components/dashboard/resourceConfig";

type ResourceManagerProps = {
  config: ResourceConfig;
  activeSubtab: string;
};

function emptyRecord(config: ResourceConfig) {
  return Object.fromEntries(config.fields.map((field) => [field.key, ""])) as BackendRecord;
}

function statusClass(status?: string) {
  const value = status?.toLowerCase() ?? "";

  if (value.includes("ready") || value.includes("active") || value.includes("enrolled")) {
    return "bg-emerald-50 text-emerald-700";
  }

  if (value.includes("review") || value.includes("pending") || value.includes("invited")) {
    return "bg-amber-50 text-amber-700";
  }

  return "bg-slate-100 text-slate-600";
}

export function ResourceManager({ config, activeSubtab }: ResourceManagerProps) {
  const [rows, setRows] = useState<BackendRecord[]>([]);
  const [form, setForm] = useState<BackendRecord>(() => emptyRecord(config));
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState("Loading records...");

  const readyCount = useMemo(
    () =>
      rows.filter((row) => {
        const status = row.status?.toLowerCase() ?? "";
        return status.includes("ready") || status.includes("active") || status.includes("enrolled");
      }).length,
    [rows],
  );

  async function loadRows(query = search) {
    const params = query ? `?search=${encodeURIComponent(query)}` : "";
    const response = await fetch(`/api/${config.resource}${params}`);
    const data = (await response.json()) as BackendRecord[];
    setRows(data);
    setMessage(`${data.length} ${config.statusLabel.toLowerCase()} loaded`);
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadRows("");
    }, 0);

    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.resource]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const isEditing = Boolean(editingId);
    const endpoint = isEditing ? `/api/${config.resource}/${editingId}` : `/api/${config.resource}`;
    const response = await fetch(endpoint, {
      method: isEditing ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!response.ok) {
      setMessage("Unable to save record");
      return;
    }

    setForm(emptyRecord(config));
    setEditingId(null);
    setMessage(isEditing ? "Record updated" : "Record added");
    await loadRows();
  }

  async function deleteRow(id: string) {
    const response = await fetch(`/api/${config.resource}/${id}`, { method: "DELETE" });

    if (!response.ok) {
      setMessage("Unable to delete record");
      return;
    }

    setMessage("Record deleted");
    await loadRows();
  }

  function editRow(row: BackendRecord) {
    setEditingId(row.id);
    setForm({ ...emptyRecord(config), ...row });
    setMessage(`Editing ${row.name ?? row.subject ?? row.user ?? row.id}`);
  }

  return (
    <section className="space-y-5">
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Subtab</p>
          <p className="mt-2 text-xl font-semibold text-slate-950">{activeSubtab}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Records</p>
          <p className="mt-2 text-xl font-semibold text-slate-950">{rows.length}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Ready / Active</p>
          <p className="mt-2 text-xl font-semibold text-slate-950">{readyCount}</p>
        </div>
      </div>

      <div className="grid grid-cols-[0.9fr_1.4fr] gap-5">
        <form className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm" onSubmit={handleSubmit}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-slate-950">
                {editingId ? "Edit Record" : `Add ${config.title}`}
              </h2>
              <p className="mt-1 text-sm leading-6 text-slate-500">{config.description}</p>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {config.fields.map((field) => (
              <label key={field.key} className="block">
                <span className="text-sm font-medium text-slate-700">{field.label}</span>
                <input
                  className="mt-2 h-10 w-full rounded-md border border-slate-200 px-3 text-sm outline-none transition focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
                  onChange={(event) => setForm((current) => ({ ...current, [field.key]: event.target.value }))}
                  placeholder={field.placeholder}
                  type="text"
                  value={form[field.key] ?? ""}
                />
              </label>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-3">
            <button
              className="rounded-md bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
              type="submit"
            >
              {editingId ? "Update" : "Add"}
            </button>
            {editingId ? (
              <button
                className="rounded-md border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                onClick={() => {
                  setEditingId(null);
                  setForm(emptyRecord(config));
                }}
                type="button"
              >
                Cancel
              </button>
            ) : null}
          </div>
        </form>

        <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between gap-4 border-b border-slate-100 p-5">
            <div>
              <h2 className="text-lg font-semibold text-slate-950">{config.statusLabel}</h2>
              <p className="mt-1 text-sm text-slate-500">{message}</p>
            </div>
            <form
              className="flex gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                void loadRows(search);
              }}
            >
              <input
                className="h-10 w-64 rounded-md border border-slate-200 px-3 text-sm outline-none transition focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search records"
                type="search"
                value={search}
              />
              <button className="rounded-md bg-slate-950 px-4 text-sm font-semibold text-white" type="submit">
                Search
              </button>
            </form>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">
                <tr>
                  {config.columns.map((column) => (
                    <th key={column} className="px-4 py-3">
                      {column}
                    </th>
                  ))}
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((row) => (
                  <tr key={row.id} className="text-slate-700">
                    {config.columns.map((column) => (
                      <td key={column} className="px-4 py-3">
                        {column === "status" || column === "rate" ? (
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass(row[column])}`}>
                            {row[column]}
                          </span>
                        ) : (
                          row[column]
                        )}
                      </td>
                    ))}
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button className="text-xs font-semibold text-amber-700" onClick={() => editRow(row)} type="button">
                          Edit
                        </button>
                        <button className="text-xs font-semibold text-red-600" onClick={() => deleteRow(row.id)} type="button">
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
