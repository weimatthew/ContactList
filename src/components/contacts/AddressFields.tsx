"use client";

import { useFieldArray, useFormContext } from "react-hook-form";
import Input from "@/components/ui/Input";
import Label from "@/components/ui/Label";
import Button from "@/components/ui/Button";
import { Plus, Trash2 } from "lucide-react";
import type { ContactInput } from "@/lib/validations/contact";

export default function AddressFields() {
  const {
    register,
    formState: { errors },
  } = useFormContext<ContactInput>();
  const { fields, append, remove } = useFieldArray<ContactInput>({
    name: "addresses",
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-700">Addresses</h3>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() =>
            append({ type: "home", street: "", city: "", state: "", zip: "", country: "" })
          }
        >
          <Plus className="h-4 w-4 mr-1" /> Add address
        </Button>
      </div>

      {fields.map((field, i) => (
        <div key={field.id} className="rounded-lg border border-slate-200 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <select
              {...register(`addresses.${i}.type`)}
              className="text-sm border border-slate-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="home">Home</option>
              <option value="work">Work</option>
              <option value="other">Other</option>
            </select>
            <button
              type="button"
              onClick={() => remove(i)}
              className="text-slate-400 hover:text-red-500"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>

          <div>
            <Label htmlFor={`street-${i}`}>Street</Label>
            <Input id={`street-${i}`} {...register(`addresses.${i}.street`)} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor={`city-${i}`}>City</Label>
              <Input id={`city-${i}`} {...register(`addresses.${i}.city`)} />
            </div>
            <div>
              <Label htmlFor={`state-${i}`}>State</Label>
              <Input id={`state-${i}`} {...register(`addresses.${i}.state`)} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor={`zip-${i}`}>ZIP</Label>
              <Input id={`zip-${i}`} {...register(`addresses.${i}.zip`)} />
            </div>
            <div>
              <Label htmlFor={`country-${i}`}>Country</Label>
              <Input id={`country-${i}`} {...register(`addresses.${i}.country`)} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
