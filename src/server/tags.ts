import { db } from "@/lib/db";
import { tags } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";
import type { TagInput } from "@/lib/validations/tag";

export async function getTagsByUser(userId: string) {
  return db.select().from(tags).where(eq(tags.userId, userId));
}

export async function createTag(userId: string, input: TagInput) {
  const [tag] = await db
    .insert(tags)
    .values({ userId, ...input })
    .returning();
  return tag;
}

export async function updateTag(
  id: string,
  userId: string,
  input: Partial<TagInput>
) {
  const [tag] = await db
    .update(tags)
    .set(input)
    .where(and(eq(tags.id, id), eq(tags.userId, userId)))
    .returning();
  return tag ?? null;
}

export async function deleteTag(id: string, userId: string) {
  const result = await db
    .delete(tags)
    .where(and(eq(tags.id, id), eq(tags.userId, userId)))
    .returning({ id: tags.id });
  return result.length > 0;
}
