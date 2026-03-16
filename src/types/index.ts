import type { InferSelectModel } from "drizzle-orm";
import type { contacts, addresses, tags, users } from "@/lib/db/schema";

export type User = InferSelectModel<typeof users>;
export type Contact = InferSelectModel<typeof contacts>;
export type Address = InferSelectModel<typeof addresses>;
export type Tag = InferSelectModel<typeof tags>;

export type ContactWithDetails = Contact & {
  addresses: Address[];
  tags: Tag[];
};

// Extend next-auth session type
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }
}
