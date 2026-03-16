import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import bcrypt from "bcryptjs";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "../src/lib/db/schema";

const client = postgres(process.env.DATABASE_URL!, { prepare: false });
const db = drizzle(client, { schema });

async function seed() {
  console.log("Seeding database...");

  // Create user
  const passwordHash = await bcrypt.hash("password123", 12);
  const [user] = await db
    .insert(schema.users)
    .values({ username: "demo", passwordHash })
    .returning();
  console.log(`Created user: ${user.username}`);

  // Create tags
  const tagData = [
    { userId: user.id, name: "Family",   color: "#ef4444" },
    { userId: user.id, name: "Work",     color: "#3b82f6" },
    { userId: user.id, name: "Friend",   color: "#22c55e" },
    { userId: user.id, name: "VIP",      color: "#f59e0b" },
    { userId: user.id, name: "Neighbor", color: "#8b5cf6" },
  ];
  const tags = await db.insert(schema.tags).values(tagData).returning();
  console.log(`Created ${tags.length} tags`);

  const [family, work, friend, vip, neighbor] = tags;

  // Create contacts
  const contactData = [
    {
      userId: user.id,
      firstName: "Alice",
      lastName: "Johnson",
      email: "alice.johnson@example.com",
      phone: "555-0101",
      company: "Acme Corp",
      jobTitle: "Product Manager",
      notes: "Met at the 2024 tech conference.",
    },
    {
      userId: user.id,
      firstName: "Bob",
      lastName: "Smith",
      email: "bob.smith@example.com",
      phone: "555-0102",
      company: "Globex",
      jobTitle: "Software Engineer",
      notes: "College roommate, now works remotely.",
    },
    {
      userId: user.id,
      firstName: "Carol",
      lastName: "Williams",
      email: "carol.w@example.com",
      phone: "555-0103",
      company: null,
      jobTitle: null,
      notes: "Sister — birthday is March 5th.",
    },
    {
      userId: user.id,
      firstName: "David",
      lastName: "Brown",
      email: "david.brown@brownconsulting.com",
      phone: "555-0104",
      company: "Brown Consulting",
      jobTitle: "CEO",
      notes: "Key client, prefers email over calls.",
    },
    {
      userId: user.id,
      firstName: "Eva",
      lastName: "Martinez",
      email: "eva.m@example.com",
      phone: "555-0105",
      company: "Initech",
      jobTitle: "Designer",
      notes: "Collaborates on freelance projects.",
    },
    {
      userId: user.id,
      firstName: "Frank",
      lastName: "Lee",
      email: "frank.lee@example.com",
      phone: "555-0106",
      company: null,
      jobTitle: null,
      notes: "Next door neighbor, has a spare key.",
    },
    {
      userId: user.id,
      firstName: "Grace",
      lastName: "Kim",
      email: "grace.kim@starkind.com",
      phone: "555-0107",
      company: "Stark Industries",
      jobTitle: "VP of Engineering",
      notes: "Mentor — quarterly coffee chats.",
    },
  ];

  const contacts = await db
    .insert(schema.contacts)
    .values(contactData)
    .returning();
  console.log(`Created ${contacts.length} contacts`);

  const [alice, bob, carol, david, eva, frank, grace] = contacts;

  // Create addresses
  await db.insert(schema.addresses).values([
    {
      contactId: alice.id,
      type: "work",
      street: "100 Main St",
      city: "Springfield",
      state: "IL",
      zip: "62701",
      country: "USA",
    },
    {
      contactId: bob.id,
      type: "home",
      street: "42 Elm Ave",
      city: "Portland",
      state: "OR",
      zip: "97201",
      country: "USA",
    },
    {
      contactId: carol.id,
      type: "home",
      street: "7 Oak Lane",
      city: "Denver",
      state: "CO",
      zip: "80201",
      country: "USA",
    },
    {
      contactId: david.id,
      type: "work",
      street: "Suite 900, 1 Financial Plaza",
      city: "New York",
      state: "NY",
      zip: "10004",
      country: "USA",
    },
    {
      contactId: frank.id,
      type: "home",
      street: "12 Maple Dr",
      city: "Austin",
      state: "TX",
      zip: "73301",
      country: "USA",
    },
  ]);
  console.log("Created addresses");

  // Assign tags to contacts
  await db.insert(schema.contactTags).values([
    { contactId: alice.id, tagId: work.id },
    { contactId: alice.id, tagId: friend.id },
    { contactId: bob.id,   tagId: friend.id },
    { contactId: carol.id, tagId: family.id },
    { contactId: david.id, tagId: work.id },
    { contactId: david.id, tagId: vip.id },
    { contactId: eva.id,   tagId: work.id },
    { contactId: eva.id,   tagId: friend.id },
    { contactId: frank.id, tagId: neighbor.id },
    { contactId: grace.id, tagId: work.id },
    { contactId: grace.id, tagId: vip.id },
  ]);
  console.log("Assigned tags to contacts");

  console.log("\nDone! Login with username: demo / password: password123");
  await client.end();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
