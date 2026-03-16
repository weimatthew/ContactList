"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { tagSchema, type TagInput } from "@/lib/validations/tag";
import Input from "@/components/ui/Input";
import Label from "@/components/ui/Label";
import Button from "@/components/ui/Button";

const PRESET_COLORS = [
  "#3b82f6", "#10b981", "#f59e0b", "#ef4444",
  "#8b5cf6", "#ec4899", "#06b6d4", "#84cc16",
];

interface TagFormProps {
  defaultValues?: Partial<TagInput>;
  onSubmit: (data: TagInput) => Promise<void>;
  onCancel: () => void;
  submitLabel?: string;
}

export default function TagForm({
  defaultValues,
  onSubmit,
  onCancel,
  submitLabel = "Create tag",
}: TagFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<TagInput>({
    resolver: zodResolver(tagSchema),
    defaultValues: { name: "", color: "#3b82f6", ...defaultValues },
  });

  const color = watch("color");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label htmlFor="tagName">Name</Label>
        <Input id="tagName" {...register("name")} error={errors.name?.message} />
        {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
      </div>

      <div>
        <Label>Color</Label>
        <div className="mt-2 flex items-center gap-2 flex-wrap">
          {PRESET_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setValue("color", c)}
              className={`h-7 w-7 rounded-full transition-transform ${
                color === c ? "scale-125 ring-2 ring-offset-2 ring-slate-400" : ""
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
          <input
            type="color"
            {...register("color")}
            className="h-7 w-7 cursor-pointer rounded-full border-0"
            title="Custom color"
          />
        </div>
        {errors.color && <p className="mt-1 text-xs text-red-500">{errors.color.message}</p>}
      </div>

      <div className="flex gap-2 pt-2">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving…" : submitLabel}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
