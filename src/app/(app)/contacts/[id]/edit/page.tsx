import { auth } from "@/lib/auth/session";
import { redirect, notFound } from "next/navigation";
import { getContactById } from "@/server/contacts";
import { getTagsByUser } from "@/server/tags";
import ContactForm from "@/components/contacts/ContactForm";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditContactPage({ params }: PageProps) {
  const session = await auth();
  if (!session) redirect("/login");

  const { id } = await params;
  const [contact, tags] = await Promise.all([
    getContactById(id, session.user.id),
    getTagsByUser(session.user.id),
  ]);

  if (!contact) notFound();

  const defaultValues = {
    firstName: contact.firstName,
    lastName: contact.lastName ?? "",
    email: contact.email ?? "",
    phone: contact.phone ?? "",
    company: contact.company ?? "",
    jobTitle: contact.jobTitle ?? "",
    notes: contact.notes ?? "",
    photo: contact.photo ?? "",
    tagIds: contact.tags.map((t) => t.id),
    addresses: contact.addresses.map((a) => ({
      id: a.id,
      type: a.type as "home" | "work" | "other",
      street: a.street ?? "",
      city: a.city ?? "",
      state: a.state ?? "",
      zip: a.zip ?? "",
      country: a.country ?? "",
    })),
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Edit contact</h1>
      <ContactForm defaultValues={defaultValues} contactId={id} tags={tags} />
    </div>
  );
}
