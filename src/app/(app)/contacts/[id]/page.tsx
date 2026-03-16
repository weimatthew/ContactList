import { auth } from "@/lib/auth/session";
import { redirect, notFound } from "next/navigation";
import { getContactById } from "@/server/contacts";
import Link from "next/link";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import DeleteContactButton from "./DeleteContactButton";
import { fullName } from "@/lib/utils";
import { Mail, Phone, Building2, MapPin, Pencil } from "lucide-react";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ContactDetailPage({ params }: PageProps) {
  const session = await auth();
  if (!session) redirect("/login");

  const { id } = await params;
  const contact = await getContactById(id, session.user.id);
  if (!contact) notFound();

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="flex items-start justify-between mb-6">
        <Link href="/dashboard" className="text-sm text-blue-600 hover:underline">
          ← Back
        </Link>
        <div className="flex gap-2">
          <Link href={`/contacts/${id}/edit`}>
            <Button variant="secondary" size="sm">
              <Pencil className="h-4 w-4 mr-1" /> Edit
            </Button>
          </Link>
          <DeleteContactButton id={id} />
        </div>
      </div>

      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Avatar firstName={contact.firstName} lastName={contact.lastName} photo={contact.photo} size="lg" />
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {fullName(contact.firstName, contact.lastName)}
          </h1>
          {contact.jobTitle && (
            <p className="text-slate-500">{contact.jobTitle}</p>
          )}
          {contact.company && (
            <p className="flex items-center gap-1 text-slate-500 text-sm">
              <Building2 className="h-4 w-4" /> {contact.company}
            </p>
          )}
        </div>
      </div>

      {/* Tags */}
      {contact.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {contact.tags.map((tag) => (
            <Badge key={tag.id} label={tag.name} color={tag.color} />
          ))}
        </div>
      )}

      {/* Contact details */}
      <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-100 mb-6">
        {contact.email && (
          <div className="flex items-center gap-3 px-4 py-3">
            <Mail className="h-4 w-4 text-slate-400" />
            <a href={`mailto:${contact.email}`} className="text-blue-600 hover:underline text-sm">
              {contact.email}
            </a>
          </div>
        )}
        {contact.phone && (
          <div className="flex items-center gap-3 px-4 py-3">
            <Phone className="h-4 w-4 text-slate-400" />
            <a href={`tel:${contact.phone}`} className="text-sm text-slate-700">
              {contact.phone}
            </a>
          </div>
        )}
      </div>

      {/* Addresses */}
      {contact.addresses.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">
            Addresses
          </h2>
          <div className="space-y-3">
            {contact.addresses.map((addr) => (
              <div key={addr.id} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
                <MapPin className="h-4 w-4 text-slate-400 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase mb-1">{addr.type}</p>
                  {addr.street && <p className="text-sm text-slate-700">{addr.street}</p>}
                  {(addr.city || addr.state || addr.zip) && (
                    <p className="text-sm text-slate-700">
                      {[addr.city, addr.state, addr.zip].filter(Boolean).join(", ")}
                    </p>
                  )}
                  {addr.country && <p className="text-sm text-slate-700">{addr.country}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Notes */}
      {contact.notes && (
        <div>
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">Notes</h2>
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
            <p className="text-sm text-slate-700 whitespace-pre-wrap">{contact.notes}</p>
          </div>
        </div>
      )}
    </div>
  );
}
