"use client";

import { useFormContext } from "react-hook-form";
import Badge from "@/components/ui/Badge";
import type { Tag } from "@/types";
import type { ContactInput } from "@/lib/validations/contact";

interface TagSelectorProps {
  availableTags: Tag[];
}

export default function TagSelector({ availableTags }: TagSelectorProps) {
  const { watch, setValue } = useFormContext<ContactInput>();
  const selected = watch("tagIds") ?? [];

  const toggle = (id: string) => {
    if (selected.includes(id)) {
      setValue("tagIds", selected.filter((t) => t !== id));
    } else {
      setValue("tagIds", [...selected, id]);
    }
  };

  if (!availableTags.length) {
    return (
      <p className="text-sm text-slate-400">
        No tags yet.{" "}
        <a href="/tags" className="text-blue-600 hover:underline">
          Create some tags
        </a>{" "}
        first.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {availableTags.map((tag) => {
        const isSelected = selected.includes(tag.id);
        return (
          <button
            key={tag.id}
            type="button"
            onClick={() => toggle(tag.id)}
            className={`rounded-full px-3 py-1 text-xs font-medium border-2 transition-all ${
              isSelected ? "border-transparent text-white" : "border-current bg-transparent"
            }`}
            style={{
              backgroundColor: isSelected ? tag.color : "transparent",
              color: isSelected ? "white" : tag.color,
              borderColor: tag.color,
            }}
          >
            {tag.name}
          </button>
        );
      })}
    </div>
  );
}
