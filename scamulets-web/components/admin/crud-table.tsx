"use client";

import type { ReactNode } from "react";

type CrudTableProps = {
  title: string;
  description: string;
  columns: string[];
  rows: Array<Record<string, string | number | ReactNode>>;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  editHref?: (id: string) => string;
  deleteAction?: (formData: FormData) => Promise<unknown>;
};

export function CrudTable({ title, description, columns, rows, onEdit, onDelete, editHref, deleteAction }: CrudTableProps) {
  return (
    <section className="rounded-[1.5rem] border border-[#c9a227]/30 bg-[#050505]/95 p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">Manage</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">{title}</h2>
          <p className="mt-2 text-sm text-[#d9c79b]">{description}</p>
        </div>
        <button className="rounded-full bg-[#d4af37] px-4 py-2 text-sm font-semibold text-[#170f04] transition hover:bg-[#f1c96a]">
          Add New
        </button>
      </div>

      <div className="mt-6 overflow-hidden rounded-[1rem] border border-[#c9a227]/20">
        <table className="min-w-full divide-y divide-[#c9a227]/20 text-sm">
          <thead className="bg-[#111111] text-[#d4af37]">
            <tr>
              {columns.map((column) => (
                <th key={column} className="px-4 py-3 text-left font-medium">
                  {column}
                </th>
              ))}
              <th className="px-4 py-3 text-left font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#c9a227]/20 bg-[#0c0c0c]">
            {rows.map((row, index) => (
              <tr key={index} className="hover:bg-[#111111]">
                {columns.map((column) => (
                  <td key={column} className="px-4 py-3 text-[#f7f0de]">
                    {row[column] ?? "—"}
                  </td>
                ))}
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    {editHref ? (
                      <a
                        href={editHref(String(row.id ?? ""))}
                        className="rounded-full border border-[#c9a227]/30 px-3 py-1 text-xs text-[#d4af37]"
                      >
                        Edit
                      </a>
                    ) : (
                      <button
                        className="rounded-full border border-[#c9a227]/30 px-3 py-1 text-xs text-[#d4af37]"
                        onClick={() => onEdit?.(String(row.id ?? ""))}
                      >
                        Edit
                      </button>
                    )}
                    {deleteAction ? (
                      <form action={async (formData: FormData) => {
                        await deleteAction(formData);
                      }}>
                        <input type="hidden" name="id" value={String(row.id ?? "")} />
                        <button type="submit" className="rounded-full border border-white/10 px-3 py-1 text-xs text-[#d9c79b]">
                          Delete
                        </button>
                      </form>
                    ) : (
                      <button
                        className="rounded-full border border-white/10 px-3 py-1 text-xs text-[#d9c79b]"
                        onClick={() => onDelete?.(String(row.id ?? ""))}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
