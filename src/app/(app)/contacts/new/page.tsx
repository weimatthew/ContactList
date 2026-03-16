import { auth } from "@/lib/auth/session";
import { redirect } from "next/navigation";
import { getTagsByUser } from "@/server/tags";
import ContactForm from "@/components/contacts/ContactForm";

export default async function NewContactPage() {
  const session = await auth();
  if (!session) redirect("/login");

  const tags = await getTagsByUser(session.user.id);

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">New contact</h1>
      <ContactForm tags={tags} />
    </div>
  );
}
