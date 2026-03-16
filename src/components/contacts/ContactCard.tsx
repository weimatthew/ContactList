import Link from "next/link";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import { Mail, Phone, Building2 } from "lucide-react";
import type { ContactWithDetails } from "@/types";
import { fullName } from "@/lib/utils";

export default function ContactCard({ contact }: { contact: ContactWithDetails }) {
  return (
    <Link
      href={`/contacts/${contact.id}`}
      className="block rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md hover:border-blue-300 transition-all"
    >
      <div className="flex items-start gap-3">
        <Avatar
          firstName={contact.firstName}
          lastName={contact.lastName}
          photo={contact.photo}
          size="md"
        />
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-slate-900 truncate">
            {fullName(contact.firstName, contact.lastName)}
          </p>
          {contact.company && (
            <p className="flex items-center gap-1 text-xs text-slate-500 mt-0.5 truncate">
              <Building2 className="h-3 w-3 flex-shrink-0" />
              {contact.company}
            </p>
          )}
        </div>
      </div>

      <div className="mt-3 space-y-1">
        {contact.email && (
          <p className="flex items-center gap-1.5 text-xs text-slate-600 truncate">
            <Mail className="h-3 w-3 flex-shrink-0 text-slate-400" />
            {contact.email}
          </p>
        )}
        {contact.phone && (
          <p className="flex items-center gap-1.5 text-xs text-slate-600">
            <Phone className="h-3 w-3 flex-shrink-0 text-slate-400" />
            {contact.phone}
          </p>
        )}
      </div>

      {contact.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1">
          {contact.tags.map((tag) => (
            <Badge key={tag.id} label={tag.name} color={tag.color} />
          ))}
        </div>
      )}
    </Link>
  );
}
