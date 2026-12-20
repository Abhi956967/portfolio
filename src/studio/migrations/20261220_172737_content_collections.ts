import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_projects_kind" AS ENUM('Voice', 'Chat', 'RAG', 'Automation');
  CREATE TYPE "public"."enum_projects_cover" AS ENUM('rings', 'grid', 'bars', 'tiles', 'dots');
  CREATE TYPE "public"."enum_projects_visual" AS ENUM('voice', 'doc', 'chat');
  CREATE TYPE "public"."enum_projects_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__projects_v_version_kind" AS ENUM('Voice', 'Chat', 'RAG', 'Automation');
  CREATE TYPE "public"."enum__projects_v_version_cover" AS ENUM('rings', 'grid', 'bars', 'tiles', 'dots');
  CREATE TYPE "public"."enum__projects_v_version_visual" AS ENUM('voice', 'doc', 'chat');
  CREATE TYPE "public"."enum__projects_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_writing_kind" AS ENUM('Article', 'Note', 'Video');
  CREATE TYPE "public"."enum_writing_topic" AS ENUM('Voice', 'Evals', 'RAG', 'Speed', 'Career');
  CREATE TYPE "public"."enum_writing_cover" AS ENUM('rings', 'grid', 'bars', 'tiles', 'dots');
  CREATE TYPE "public"."enum_writing_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__writing_v_version_kind" AS ENUM('Article', 'Note', 'Video');
  CREATE TYPE "public"."enum__writing_v_version_topic" AS ENUM('Voice', 'Evals', 'RAG', 'Speed', 'Career');
  CREATE TYPE "public"."enum__writing_v_version_cover" AS ENUM('rings', 'grid', 'bars', 'tiles', 'dots');
  CREATE TYPE "public"."enum__writing_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TABLE "projects_case_study_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "projects_case_study_problem_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "projects_case_study_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"tags" varchar
  );
  
  CREATE TABLE "projects_case_study_broke" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"problem" varchar,
  	"detail" varchar,
  	"found" varchar,
  	"fix" varchar
  );
  
  CREATE TABLE "projects_case_study_results" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "projects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"summary" varchar,
  	"kind" "enum_projects_kind",
  	"year" numeric,
  	"cover" "enum_projects_cover" DEFAULT 'rings',
  	"tags" varchar,
  	"demo_video_id" integer,
  	"featured" boolean,
  	"visual" "enum_projects_visual",
  	"metrics" varchar,
  	"slug" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"case_study_lede" varchar,
  	"case_study_problem_statement" varchar,
  	"case_study_result_note" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_projects_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_projects_v_version_case_study_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_version_case_study_problem_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_version_case_study_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"tags" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_version_case_study_broke" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"problem" varchar,
  	"detail" varchar,
  	"found" varchar,
  	"fix" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_version_case_study_results" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_summary" varchar,
  	"version_kind" "enum__projects_v_version_kind",
  	"version_year" numeric,
  	"version_cover" "enum__projects_v_version_cover" DEFAULT 'rings',
  	"version_tags" varchar,
  	"version_demo_video_id" integer,
  	"version_featured" boolean,
  	"version_visual" "enum__projects_v_version_visual",
  	"version_metrics" varchar,
  	"version_slug" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_case_study_lede" varchar,
  	"version_case_study_problem_statement" varchar,
  	"version_case_study_result_note" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__projects_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "writing" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"summary" varchar,
  	"kind" "enum_writing_kind" DEFAULT 'Article',
  	"topic" "enum_writing_topic",
  	"cover" "enum_writing_cover" DEFAULT 'rings',
  	"tags" varchar,
  	"minutes" numeric,
  	"body" jsonb,
  	"project_id" integer,
  	"published_at" timestamp(3) with time zone,
  	"featured" boolean,
  	"slug" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_writing_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_writing_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_summary" varchar,
  	"version_kind" "enum__writing_v_version_kind" DEFAULT 'Article',
  	"version_topic" "enum__writing_v_version_topic",
  	"version_cover" "enum__writing_v_version_cover" DEFAULT 'rings',
  	"version_tags" varchar,
  	"version_minutes" numeric,
  	"version_body" jsonb,
  	"version_project_id" integer,
  	"version_published_at" timestamp(3) with time zone,
  	"version_featured" boolean,
  	"version_slug" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__writing_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "payload_jobs_log" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"executed_at" timestamp(3) with time zone NOT NULL,
  	"completed_at" timestamp(3) with time zone NOT NULL,
  	"task_slug" "enum_payload_jobs_log_task_slug" NOT NULL,
  	"task_i_d" varchar NOT NULL,
  	"input" jsonb,
  	"output" jsonb,
  	"state" "enum_payload_jobs_log_state" NOT NULL,
  	"error" jsonb
  );
  
  CREATE TABLE "payload_jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"input" jsonb,
  	"completed_at" timestamp(3) with time zone,
  	"total_tried" numeric DEFAULT 0,
  	"has_error" boolean DEFAULT false,
  	"error" jsonb,
  	"task_slug" "enum_payload_jobs_task_slug",
  	"queue" varchar DEFAULT 'default',
  	"wait_until" timestamp(3) with time zone,
  	"processing" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "projects_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "writing_id" integer;
  ALTER TABLE "projects_case_study_facts" ADD CONSTRAINT "projects_case_study_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_case_study_problem_points" ADD CONSTRAINT "projects_case_study_problem_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_case_study_steps" ADD CONSTRAINT "projects_case_study_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_case_study_broke" ADD CONSTRAINT "projects_case_study_broke_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_case_study_results" ADD CONSTRAINT "projects_case_study_results_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_demo_video_id_media_id_fk" FOREIGN KEY ("demo_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_version_case_study_facts" ADD CONSTRAINT "_projects_v_version_case_study_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_case_study_problem_points" ADD CONSTRAINT "_projects_v_version_case_study_problem_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_case_study_steps" ADD CONSTRAINT "_projects_v_version_case_study_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_case_study_broke" ADD CONSTRAINT "_projects_v_version_case_study_broke_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_case_study_results" ADD CONSTRAINT "_projects_v_version_case_study_results_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_parent_id_projects_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_demo_video_id_media_id_fk" FOREIGN KEY ("version_demo_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "writing" ADD CONSTRAINT "writing_project_id_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_writing_v" ADD CONSTRAINT "_writing_v_parent_id_writing_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."writing"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_writing_v" ADD CONSTRAINT "_writing_v_version_project_id_projects_id_fk" FOREIGN KEY ("version_project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "projects_case_study_facts_order_idx" ON "projects_case_study_facts" USING btree ("_order");
  CREATE INDEX "projects_case_study_facts_parent_id_idx" ON "projects_case_study_facts" USING btree ("_parent_id");
  CREATE INDEX "projects_case_study_problem_points_order_idx" ON "projects_case_study_problem_points" USING btree ("_order");
  CREATE INDEX "projects_case_study_problem_points_parent_id_idx" ON "projects_case_study_problem_points" USING btree ("_parent_id");
  CREATE INDEX "projects_case_study_steps_order_idx" ON "projects_case_study_steps" USING btree ("_order");
  CREATE INDEX "projects_case_study_steps_parent_id_idx" ON "projects_case_study_steps" USING btree ("_parent_id");
  CREATE INDEX "projects_case_study_broke_order_idx" ON "projects_case_study_broke" USING btree ("_order");
  CREATE INDEX "projects_case_study_broke_parent_id_idx" ON "projects_case_study_broke" USING btree ("_parent_id");
  CREATE INDEX "projects_case_study_results_order_idx" ON "projects_case_study_results" USING btree ("_order");
  CREATE INDEX "projects_case_study_results_parent_id_idx" ON "projects_case_study_results" USING btree ("_parent_id");
  CREATE INDEX "projects_demo_video_idx" ON "projects" USING btree ("demo_video_id");
  CREATE UNIQUE INDEX "projects_slug_idx" ON "projects" USING btree ("slug");
  CREATE INDEX "projects_updated_at_idx" ON "projects" USING btree ("updated_at");
  CREATE INDEX "projects_created_at_idx" ON "projects" USING btree ("created_at");
  CREATE INDEX "projects__status_idx" ON "projects" USING btree ("_status");
  CREATE INDEX "_projects_v_version_case_study_facts_order_idx" ON "_projects_v_version_case_study_facts" USING btree ("_order");
  CREATE INDEX "_projects_v_version_case_study_facts_parent_id_idx" ON "_projects_v_version_case_study_facts" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_case_study_problem_points_order_idx" ON "_projects_v_version_case_study_problem_points" USING btree ("_order");
  CREATE INDEX "_projects_v_version_case_study_problem_points_parent_id_idx" ON "_projects_v_version_case_study_problem_points" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_case_study_steps_order_idx" ON "_projects_v_version_case_study_steps" USING btree ("_order");
  CREATE INDEX "_projects_v_version_case_study_steps_parent_id_idx" ON "_projects_v_version_case_study_steps" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_case_study_broke_order_idx" ON "_projects_v_version_case_study_broke" USING btree ("_order");
  CREATE INDEX "_projects_v_version_case_study_broke_parent_id_idx" ON "_projects_v_version_case_study_broke" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_case_study_results_order_idx" ON "_projects_v_version_case_study_results" USING btree ("_order");
  CREATE INDEX "_projects_v_version_case_study_results_parent_id_idx" ON "_projects_v_version_case_study_results" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_parent_idx" ON "_projects_v" USING btree ("parent_id");
  CREATE INDEX "_projects_v_version_version_demo_video_idx" ON "_projects_v" USING btree ("version_demo_video_id");
  CREATE INDEX "_projects_v_version_version_slug_idx" ON "_projects_v" USING btree ("version_slug");
  CREATE INDEX "_projects_v_version_version_updated_at_idx" ON "_projects_v" USING btree ("version_updated_at");
  CREATE INDEX "_projects_v_version_version_created_at_idx" ON "_projects_v" USING btree ("version_created_at");
  CREATE INDEX "_projects_v_version_version__status_idx" ON "_projects_v" USING btree ("version__status");
  CREATE INDEX "_projects_v_created_at_idx" ON "_projects_v" USING btree ("created_at");
  CREATE INDEX "_projects_v_updated_at_idx" ON "_projects_v" USING btree ("updated_at");
  CREATE INDEX "_projects_v_latest_idx" ON "_projects_v" USING btree ("latest");
  CREATE INDEX "_projects_v_autosave_idx" ON "_projects_v" USING btree ("autosave");
  CREATE INDEX "writing_project_idx" ON "writing" USING btree ("project_id");
  CREATE UNIQUE INDEX "writing_slug_idx" ON "writing" USING btree ("slug");
  CREATE INDEX "writing_updated_at_idx" ON "writing" USING btree ("updated_at");
  CREATE INDEX "writing_created_at_idx" ON "writing" USING btree ("created_at");
  CREATE INDEX "writing__status_idx" ON "writing" USING btree ("_status");
  CREATE INDEX "_writing_v_parent_idx" ON "_writing_v" USING btree ("parent_id");
  CREATE INDEX "_writing_v_version_version_project_idx" ON "_writing_v" USING btree ("version_project_id");
  CREATE INDEX "_writing_v_version_version_slug_idx" ON "_writing_v" USING btree ("version_slug");
  CREATE INDEX "_writing_v_version_version_updated_at_idx" ON "_writing_v" USING btree ("version_updated_at");
  CREATE INDEX "_writing_v_version_version_created_at_idx" ON "_writing_v" USING btree ("version_created_at");
  CREATE INDEX "_writing_v_version_version__status_idx" ON "_writing_v" USING btree ("version__status");
  CREATE INDEX "_writing_v_created_at_idx" ON "_writing_v" USING btree ("created_at");
  CREATE INDEX "_writing_v_updated_at_idx" ON "_writing_v" USING btree ("updated_at");
  CREATE INDEX "_writing_v_latest_idx" ON "_writing_v" USING btree ("latest");
  CREATE INDEX "_writing_v_autosave_idx" ON "_writing_v" USING btree ("autosave");
  CREATE INDEX "payload_jobs_log_order_idx" ON "payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_has_error_idx" ON "payload_jobs" USING btree ("has_error");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_queue_idx" ON "payload_jobs" USING btree ("queue");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_processing_idx" ON "payload_jobs" USING btree ("processing");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "payload_jobs" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_writing_fk" FOREIGN KEY ("writing_id") REFERENCES "public"."writing"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_projects_id_idx" ON "payload_locked_documents_rels" USING btree ("projects_id");
  CREATE INDEX "payload_locked_documents_rels_writing_id_idx" ON "payload_locked_documents_rels" USING btree ("writing_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects_case_study_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_case_study_problem_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_case_study_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_case_study_broke" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_case_study_results" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_version_case_study_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_version_case_study_problem_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_version_case_study_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_version_case_study_broke" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_version_case_study_results" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "writing" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_writing_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload_jobs_log" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload_jobs" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "projects_case_study_facts" CASCADE;
  DROP TABLE "projects_case_study_problem_points" CASCADE;
  DROP TABLE "projects_case_study_steps" CASCADE;
  DROP TABLE "projects_case_study_broke" CASCADE;
  DROP TABLE "projects_case_study_results" CASCADE;
  DROP TABLE "projects" CASCADE;
  DROP TABLE "_projects_v_version_case_study_facts" CASCADE;
  DROP TABLE "_projects_v_version_case_study_problem_points" CASCADE;
  DROP TABLE "_projects_v_version_case_study_steps" CASCADE;
  DROP TABLE "_projects_v_version_case_study_broke" CASCADE;
  DROP TABLE "_projects_v_version_case_study_results" CASCADE;
  DROP TABLE "_projects_v" CASCADE;
  DROP TABLE "writing" CASCADE;
  DROP TABLE "_writing_v" CASCADE;
  DROP TABLE "payload_jobs_log" CASCADE;
  DROP TABLE "payload_jobs" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_projects_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_writing_fk";
  
  DROP INDEX "payload_locked_documents_rels_projects_id_idx";
  DROP INDEX "payload_locked_documents_rels_writing_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "projects_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "writing_id";
  DROP TYPE "public"."enum_projects_kind";
  DROP TYPE "public"."enum_projects_cover";
  DROP TYPE "public"."enum_projects_visual";
  DROP TYPE "public"."enum_projects_status";
  DROP TYPE "public"."enum__projects_v_version_kind";
  DROP TYPE "public"."enum__projects_v_version_cover";
  DROP TYPE "public"."enum__projects_v_version_visual";
  DROP TYPE "public"."enum__projects_v_version_status";
  DROP TYPE "public"."enum_writing_kind";
  DROP TYPE "public"."enum_writing_topic";
  DROP TYPE "public"."enum_writing_cover";
  DROP TYPE "public"."enum_writing_status";
  DROP TYPE "public"."enum__writing_v_version_kind";
  DROP TYPE "public"."enum__writing_v_version_topic";
  DROP TYPE "public"."enum__writing_v_version_cover";
  DROP TYPE "public"."enum__writing_v_version_status";
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  DROP TYPE "public"."enum_payload_jobs_log_state";
  DROP TYPE "public"."enum_payload_jobs_task_slug";`)
}
