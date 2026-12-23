import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const registrations = sqliteTable("registrations", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  nim: text("nim").notNull().unique(),
  nama: text("nama").notNull(),
  email: text("email").notNull(),
  judulProposal: text("judul_proposal").notNull(),
  pembimbing1: text("pembimbing_1").notNull(),
  pembimbing2: text("pembimbing_2"),
  documentPath: text("document_path"),
  emailSend: integer("email_send", { mode: "boolean" })
    .notNull()
    .default(false),
  createAt: integer("create_at", { mode: "timestamp" }).$defaultFn(
    () => new Date(),
  ),
});
