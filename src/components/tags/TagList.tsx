"use client";

import { useState } from "react";
import { mutate } from "swr";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import TagForm from "./TagForm";
import { Pencil, Trash2 } from "lucide-react";
import type { Tag } from "@/types";
import type { TagInput } from "@/lib/validations/tag";

interface TagListProps {
  tags: Tag[];
  onRefresh: () => void;
}

export default function TagList({ tags, onRefresh }: TagListProps) {
  const [editing, setEditing] = useState<Tag | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this tag?")) return;
    await fetch(`/api/tags/${id}`, { method: "DELETE" });
    onRefresh();
  };

  const handleUpdate = async (data: TagInput) => {
    if (!editing) return;
    await fetch(`/api/tags/${editing.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setEditing(null);
    onRefresh();
  };

  if (!tags.length) {
    return (
      <p className="text-sm text-slate-400 py-4">No tags yet. Create your first tag above.</p>
    );
  }

  return (
    <>
      <ul className="divide-y divide-slate-100">
        {tags.map((tag) => (
          <li key={tag.id} className="flex items-center justify-between py-3">
            <Badge label={tag.name} color={tag.color} />
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => setEditing(tag)}>
                <Pencil className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => handleDelete(tag.id)}>
                <Trash2 className="h-4 w-4 text-red-400" />
              </Button>
            </div>
          </li>
        ))}
      </ul>

      <Modal
        open={!!editing}
        onClose={() => setEditing(null)}
        title="Edit tag"
      >
        {editing && (
          <TagForm
            defaultValues={{ name: editing.name, color: editing.color }}
            onSubmit={handleUpdate}
            onCancel={() => setEditing(null)}
            submitLabel="Save changes"
          />
        )}
      </Modal>
    </>
  );
}
