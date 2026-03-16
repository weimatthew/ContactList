"use client";

import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import { Trash2 } from "lucide-react";

export default function DeleteContactButton({ id }: { id: string }) {
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("Delete this contact? This cannot be undone.")) return;
    await fetch(`/api/contacts/${id}`, { method: "DELETE" });
    router.push("/dashboard");
    router.refresh();
  };

  return (
    <Button variant="danger" size="sm" onClick={handleDelete}>
      <Trash2 className="h-4 w-4 mr-1" /> Delete
    </Button>
  );
}
