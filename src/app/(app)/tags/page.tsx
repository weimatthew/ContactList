"use client";

import { useState } from "react";
import useSWR from "swr";
import TagForm from "@/components/tags/TagForm";
import TagList from "@/components/tags/TagList";
import type { Tag } from "@/types";
import type { TagInput } from "@/lib/validations/tag";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function TagsPage() {
  const { data: tags = [], mutate } = useSWR<Tag[]>("/api/tags", fetcher);
  const [showForm, setShowForm] = useState(false);

  const handleCreate = async (data: TagInput) => {
    await fetch("/api/tags", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setShowForm(false);
    mutate();
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Tags</h1>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="text-sm text-blue-600 hover:underline"
          >
            + New tag
          </button>
        )}
      </div>

      {showForm && (
        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-4">
          <h2 className="text-sm font-semibold text-slate-700 mb-4">New tag</h2>
          <TagForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white px-4">
        <TagList tags={tags} onRefresh={() => mutate()} />
      </div>
    </div>
  );
}
