import { NextResponse } from "next/server";
import { auth } from "@/lib/auth/session";
import { getContacts, createContact } from "@/server/contacts";
import { contactSchema } from "@/lib/validations/contact";

export async function GET(req: Request) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const search = searchParams.get("search") ?? undefined;
  const tagId = searchParams.get("tagId") ?? undefined;

  const data = await getContacts(session.user.id, search, tagId);
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0].message },
        { status: 400 }
      );
    }

    const contact = await createContact(session.user.id, parsed.data);
    return NextResponse.json(contact, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
