import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects" ALTER COLUMN "featured" SET DEFAULT false;
  ALTER TABLE "_projects_v" ALTER COLUMN "version_featured" SET DEFAULT false;
  ALTER TABLE "writing" ALTER COLUMN "featured" SET DEFAULT false;
  ALTER TABLE "_writing_v" ALTER COLUMN "version_featured" SET DEFAULT false;
  -- Items saved before the default existed: empty means not featured.
  UPDATE "projects" SET "featured" = false WHERE "featured" IS NULL;
  UPDATE "_projects_v" SET "version_featured" = false WHERE "version_featured" IS NULL;
  UPDATE "writing" SET "featured" = false WHERE "featured" IS NULL;
  UPDATE "_writing_v" SET "version_featured" = false WHERE "version_featured" IS NULL;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects" ALTER COLUMN "featured" DROP DEFAULT;
  ALTER TABLE "_projects_v" ALTER COLUMN "version_featured" DROP DEFAULT;
  ALTER TABLE "writing" ALTER COLUMN "featured" DROP DEFAULT;
  ALTER TABLE "_writing_v" ALTER COLUMN "version_featured" DROP DEFAULT;`)
}
