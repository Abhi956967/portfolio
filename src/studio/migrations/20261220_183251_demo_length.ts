import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects" ADD COLUMN "demo_length" numeric;
  ALTER TABLE "_projects_v" ADD COLUMN "version_demo_length" numeric;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects" DROP COLUMN "demo_length";
  ALTER TABLE "_projects_v" DROP COLUMN "version_demo_length";`)
}
