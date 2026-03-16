import Link from "next/link";
import { auth } from "@/lib/auth/session";
import { redirect } from "next/navigation";
import { getContacts } from "@/server/contacts";
import { getTagsByUser } from "@/server/tags";
import ContactCard from "@/components/contacts/ContactCard";
import ContactSearch from "@/components/contacts/ContactSearch";
import Button from "@/components/ui/Button";
import { UserPlus } from "lucide-react";
import { Suspense } from "react";

interface PageProps {
  searchParams: Promise<{ search?: string; tagId?: string }>;
}

export default async function DashboardPage({ searchParams }: PageProps) {
  const session = await auth();
  if (!session) redirect("/login");

  const { search, tagId } = await searchParams;
  const [contacts, tags] = await Promise.all([
    getContacts(session.user.id, search, tagId),
    getTagsByUser(session.user.id),
  ]);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Contacts</h1>
          <p className="text-sm text-slate-500 mt-0.5">{contacts.length} contact{contacts.length !== 1 ? "s" : ""}</p>
        </div>
        <Link href="/contacts/new">
          <Button>
            <UserPlus className="h-4 w-4 mr-2" />
            New contact
          </Button>
        </Link>
      </div>

      <div className="mb-6">
        <Suspense>
          <ContactSearch tags={tags} />
        </Suspense>
      </div>

      {contacts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-slate-400 mb-4">
            {search || tagId ? "No contacts match your search." : "No contacts yet."}
          </p>
          {!search && !tagId && (
            <Link href="/contacts/new">
              <Button variant="secondary">Add your first contact</Button>
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {contacts.map((contact) => (
            <ContactCard key={contact.id} contact={contact} />
          ))}
        </div>
      )}
    </div>
  );
}
