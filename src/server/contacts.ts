import { db } from "@/lib/db";
import { contacts, addresses, contactTags, tags } from "@/lib/db/schema";
import { eq, and, or, ilike, inArray, sql } from "drizzle-orm";
import type { ContactInput } from "@/lib/validations/contact";
import type { ContactWithDetails } from "@/types";

export async function getContacts(
  userId: string,
  search?: string,
  tagId?: string
) {
  // Get matching contact IDs first
  let query = db
    .select({
      id: contacts.id,
      userId: contacts.userId,
      firstName: contacts.firstName,
      lastName: contacts.lastName,
      email: contacts.email,
      phone: contacts.phone,
      company: contacts.company,
      jobTitle: contacts.jobTitle,
      notes: contacts.notes,
      photo: contacts.photo,
      createdAt: contacts.createdAt,
      updatedAt: contacts.updatedAt,
    })
    .from(contacts)
    .where(eq(contacts.userId, userId));

  const rows = await query;

  // Filter by search
  let filtered = rows;
  if (search) {
    const lower = search.toLowerCase();
    filtered = rows.filter((c) => {
      const name = `${c.firstName} ${c.lastName ?? ""}`.toLowerCase();
      return (
        name.includes(lower) ||
        c.email?.toLowerCase().includes(lower) ||
        c.company?.toLowerCase().includes(lower)
      );
    });
  }

  if (filtered.length === 0) return [];

  const ids = filtered.map((c) => c.id);

  // Load addresses
  const allAddresses = await db
    .select()
    .from(addresses)
    .where(inArray(addresses.contactId, ids));

  // Load tags via join
  const allContactTags = await db
    .select({ contactId: contactTags.contactId, tag: tags })
    .from(contactTags)
    .innerJoin(tags, eq(contactTags.tagId, tags.id))
    .where(inArray(contactTags.contactId, ids));

  // Filter by tag if requested
  let resultIds = ids;
  if (tagId) {
    const tagContactIds = new Set(
      allContactTags
        .filter((ct) => ct.tag.id === tagId)
        .map((ct) => ct.contactId)
    );
    resultIds = ids.filter((id) => tagContactIds.has(id));
  }

  // Assemble
  return resultIds.map((id) => {
    const contact = filtered.find((c) => c.id === id)!;
    return {
      ...contact,
      addresses: allAddresses.filter((a) => a.contactId === id),
      tags: allContactTags
        .filter((ct) => ct.contactId === id)
        .map((ct) => ct.tag),
    };
  }) as ContactWithDetails[];
}

export async function getContactById(
  id: string,
  userId: string
): Promise<ContactWithDetails | null> {
  const [contact] = await db
    .select()
    .from(contacts)
    .where(and(eq(contacts.id, id), eq(contacts.userId, userId)))
    .limit(1);

  if (!contact) return null;

  const contactAddresses = await db
    .select()
    .from(addresses)
    .where(eq(addresses.contactId, id));

  const contactTagRows = await db
    .select({ tag: tags })
    .from(contactTags)
    .innerJoin(tags, eq(contactTags.tagId, tags.id))
    .where(eq(contactTags.contactId, id));

  return {
    ...contact,
    addresses: contactAddresses,
    tags: contactTagRows.map((r) => r.tag),
  };
}

export async function createContact(userId: string, input: ContactInput) {
  const { addresses: addrInput, tagIds, ...contactData } = input;

  const [contact] = await db
    .insert(contacts)
    .values({ userId, ...contactData })
    .returning();

  if (addrInput?.length) {
    await db
      .insert(addresses)
      .values(addrInput.map((a) => ({ ...a, contactId: contact.id })));
  }

  if (tagIds?.length) {
    await db
      .insert(contactTags)
      .values(tagIds.map((tagId) => ({ contactId: contact.id, tagId })));
  }

  return getContactById(contact.id, userId);
}

export async function updateContact(
  id: string,
  userId: string,
  input: ContactInput
) {
  const { addresses: addrInput, tagIds, ...contactData } = input;

  const [contact] = await db
    .update(contacts)
    .set({ ...contactData, updatedAt: new Date() })
    .where(and(eq(contacts.id, id), eq(contacts.userId, userId)))
    .returning();

  if (!contact) return null;

  // Replace addresses
  await db.delete(addresses).where(eq(addresses.contactId, id));
  if (addrInput?.length) {
    await db
      .insert(addresses)
      .values(addrInput.map((a) => ({ ...a, contactId: id })));
  }

  // Replace tags
  await db.delete(contactTags).where(eq(contactTags.contactId, id));
  if (tagIds?.length) {
    await db
      .insert(contactTags)
      .values(tagIds.map((tagId) => ({ contactId: id, tagId })));
  }

  return getContactById(id, userId);
}

export async function deleteContact(id: string, userId: string) {
  const result = await db
    .delete(contacts)
    .where(and(eq(contacts.id, id), eq(contacts.userId, userId)))
    .returning({ id: contacts.id });
  return result.length > 0;
}
