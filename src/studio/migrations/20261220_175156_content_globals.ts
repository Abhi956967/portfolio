import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_home_hero_call_who" AS ENUM('Agent', 'Lead');
  CREATE TYPE "public"."enum_home_flow_steps_icon" AS ENUM('form', 'phone', 'mic', 'spark', 'speaker', 'database');
  CREATE TYPE "public"."enum__home_v_version_hero_call_who" AS ENUM('Agent', 'Lead');
  CREATE TYPE "public"."enum__home_v_version_flow_steps_icon" AS ENUM('form', 'phone', 'mic', 'spark', 'speaker', 'database');
  CREATE TABLE "projects_demo_chapters" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"at" numeric,
  	"title" varchar
  );
  
  CREATE TABLE "_projects_v_version_demo_chapters" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"at" numeric,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "home_hero_call" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"who" "enum_home_hero_call_who" NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "home_flow_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_home_flow_steps_icon" NOT NULL,
  	"title" varchar NOT NULL,
  	"tag" varchar NOT NULL
  );
  
  CREATE TABLE "home_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "home_evals_bars" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" numeric NOT NULL
  );
  
  CREATE TABLE "home_proof_numbers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "home" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_eyebrow" varchar NOT NULL,
  	"hero_lede" varchar NOT NULL,
  	"hero_agent_label" varchar,
  	"glance_tagline" varchar,
  	"glance_years" varchar,
  	"glance_systems_live" varchar,
  	"glance_contributions" varchar,
  	"glance_now_building" varchar,
  	"glance_company" varchar,
  	"demo_project_id" integer,
  	"evals_score" varchar,
  	"evals_questions" numeric,
  	"evals_pass_rate" numeric,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "home_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "home_numbers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" numeric,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL
  );
  
  CREATE TABLE "_home_v_version_hero_call" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"who" "enum__home_v_version_hero_call_who" NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_version_flow_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__home_v_version_flow_steps_icon" NOT NULL,
  	"title" varchar NOT NULL,
  	"tag" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_version_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_version_evals_bars" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" numeric NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_version_proof_numbers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_eyebrow" varchar NOT NULL,
  	"version_hero_lede" varchar NOT NULL,
  	"version_hero_agent_label" varchar,
  	"version_glance_tagline" varchar,
  	"version_glance_years" varchar,
  	"version_glance_systems_live" varchar,
  	"version_glance_contributions" varchar,
  	"version_glance_now_building" varchar,
  	"version_glance_company" varchar,
  	"version_demo_project_id" integer,
  	"version_evals_score" varchar,
  	"version_evals_questions" numeric,
  	"version_evals_pass_rate" numeric,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_home_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_home_v_numbers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" numeric,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL
  );
  
  CREATE TABLE "about_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "about_path" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"when" varchar NOT NULL,
  	"what" varchar NOT NULL
  );
  
  CREATE TABLE "about" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"statement" varchar NOT NULL,
  	"highlight" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_about_v_version_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_v_version_path" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"when" varchar NOT NULL,
  	"what" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_statement" varchar NOT NULL,
  	"version_highlight" varchar NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "resume_experience_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "resume_experience" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"role" varchar NOT NULL,
  	"org" varchar NOT NULL,
  	"period" varchar NOT NULL
  );
  
  CREATE TABLE "resume_education" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"org" varchar NOT NULL,
  	"period" varchar NOT NULL
  );
  
  CREATE TABLE "resume" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"summary" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_resume_v_version_experience_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_resume_v_version_experience" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"role" varchar NOT NULL,
  	"org" varchar NOT NULL,
  	"period" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_resume_v_version_education" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"org" varchar NOT NULL,
  	"period" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_resume_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_summary" varchar NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "site_settings_skill_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"role" varchar NOT NULL,
  	"summary" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"photo_id" integer,
  	"open_to_work" boolean DEFAULT true,
  	"status_text" varchar DEFAULT 'Open to work',
  	"reply_time" varchar,
  	"open_to" varchar,
  	"email" varchar,
  	"linked_in" varchar,
  	"git_hub" varchar,
  	"whats_app_number" varchar,
  	"whats_app_message" varchar,
  	"resume_pdf_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_settings_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_site_settings_v_version_skill_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_settings_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_name" varchar NOT NULL,
  	"version_role" varchar NOT NULL,
  	"version_summary" varchar NOT NULL,
  	"version_description" varchar NOT NULL,
  	"version_photo_id" integer,
  	"version_open_to_work" boolean DEFAULT true,
  	"version_status_text" varchar DEFAULT 'Open to work',
  	"version_reply_time" varchar,
  	"version_open_to" varchar,
  	"version_email" varchar,
  	"version_linked_in" varchar,
  	"version_git_hub" varchar,
  	"version_whats_app_number" varchar,
  	"version_whats_app_message" varchar,
  	"version_resume_pdf_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_site_settings_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  ALTER TABLE "projects_demo_chapters" ADD CONSTRAINT "projects_demo_chapters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_demo_chapters" ADD CONSTRAINT "_projects_v_version_demo_chapters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_hero_call" ADD CONSTRAINT "home_hero_call_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_flow_steps" ADD CONSTRAINT "home_flow_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_process_steps" ADD CONSTRAINT "home_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_evals_bars" ADD CONSTRAINT "home_evals_bars_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_proof_numbers" ADD CONSTRAINT "home_proof_numbers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_demo_project_id_projects_id_fk" FOREIGN KEY ("demo_project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_texts" ADD CONSTRAINT "home_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_numbers" ADD CONSTRAINT "home_numbers_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_version_hero_call" ADD CONSTRAINT "_home_v_version_hero_call_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_version_flow_steps" ADD CONSTRAINT "_home_v_version_flow_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_version_process_steps" ADD CONSTRAINT "_home_v_version_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_version_evals_bars" ADD CONSTRAINT "_home_v_version_evals_bars_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_version_proof_numbers" ADD CONSTRAINT "_home_v_version_proof_numbers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_demo_project_id_projects_id_fk" FOREIGN KEY ("version_demo_project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_texts" ADD CONSTRAINT "_home_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_numbers" ADD CONSTRAINT "_home_v_numbers_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_columns" ADD CONSTRAINT "about_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_path" ADD CONSTRAINT "about_path_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_v_version_columns" ADD CONSTRAINT "_about_v_version_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_v_version_path" ADD CONSTRAINT "_about_v_version_path_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resume_experience_points" ADD CONSTRAINT "resume_experience_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resume_experience"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resume_experience" ADD CONSTRAINT "resume_experience_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resume"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resume_education" ADD CONSTRAINT "resume_education_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resume"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_resume_v_version_experience_points" ADD CONSTRAINT "_resume_v_version_experience_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_resume_v_version_experience"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_resume_v_version_experience" ADD CONSTRAINT "_resume_v_version_experience_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_resume_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_resume_v_version_education" ADD CONSTRAINT "_resume_v_version_education_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_resume_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_skill_groups" ADD CONSTRAINT "site_settings_skill_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_resume_pdf_id_media_id_fk" FOREIGN KEY ("resume_pdf_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings_texts" ADD CONSTRAINT "site_settings_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_settings_v_version_skill_groups" ADD CONSTRAINT "_site_settings_v_version_skill_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_settings_v" ADD CONSTRAINT "_site_settings_v_version_photo_id_media_id_fk" FOREIGN KEY ("version_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_settings_v" ADD CONSTRAINT "_site_settings_v_version_resume_pdf_id_media_id_fk" FOREIGN KEY ("version_resume_pdf_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_settings_v_texts" ADD CONSTRAINT "_site_settings_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_site_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "projects_demo_chapters_order_idx" ON "projects_demo_chapters" USING btree ("_order");
  CREATE INDEX "projects_demo_chapters_parent_id_idx" ON "projects_demo_chapters" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_demo_chapters_order_idx" ON "_projects_v_version_demo_chapters" USING btree ("_order");
  CREATE INDEX "_projects_v_version_demo_chapters_parent_id_idx" ON "_projects_v_version_demo_chapters" USING btree ("_parent_id");
  CREATE INDEX "home_hero_call_order_idx" ON "home_hero_call" USING btree ("_order");
  CREATE INDEX "home_hero_call_parent_id_idx" ON "home_hero_call" USING btree ("_parent_id");
  CREATE INDEX "home_flow_steps_order_idx" ON "home_flow_steps" USING btree ("_order");
  CREATE INDEX "home_flow_steps_parent_id_idx" ON "home_flow_steps" USING btree ("_parent_id");
  CREATE INDEX "home_process_steps_order_idx" ON "home_process_steps" USING btree ("_order");
  CREATE INDEX "home_process_steps_parent_id_idx" ON "home_process_steps" USING btree ("_parent_id");
  CREATE INDEX "home_evals_bars_order_idx" ON "home_evals_bars" USING btree ("_order");
  CREATE INDEX "home_evals_bars_parent_id_idx" ON "home_evals_bars" USING btree ("_parent_id");
  CREATE INDEX "home_proof_numbers_order_idx" ON "home_proof_numbers" USING btree ("_order");
  CREATE INDEX "home_proof_numbers_parent_id_idx" ON "home_proof_numbers" USING btree ("_parent_id");
  CREATE INDEX "home_demo_demo_project_idx" ON "home" USING btree ("demo_project_id");
  CREATE INDEX "home_texts_order_parent" ON "home_texts" USING btree ("order","parent_id");
  CREATE INDEX "home_numbers_order_parent_idx" ON "home_numbers" USING btree ("order","parent_id");
  CREATE INDEX "_home_v_version_hero_call_order_idx" ON "_home_v_version_hero_call" USING btree ("_order");
  CREATE INDEX "_home_v_version_hero_call_parent_id_idx" ON "_home_v_version_hero_call" USING btree ("_parent_id");
  CREATE INDEX "_home_v_version_flow_steps_order_idx" ON "_home_v_version_flow_steps" USING btree ("_order");
  CREATE INDEX "_home_v_version_flow_steps_parent_id_idx" ON "_home_v_version_flow_steps" USING btree ("_parent_id");
  CREATE INDEX "_home_v_version_process_steps_order_idx" ON "_home_v_version_process_steps" USING btree ("_order");
  CREATE INDEX "_home_v_version_process_steps_parent_id_idx" ON "_home_v_version_process_steps" USING btree ("_parent_id");
  CREATE INDEX "_home_v_version_evals_bars_order_idx" ON "_home_v_version_evals_bars" USING btree ("_order");
  CREATE INDEX "_home_v_version_evals_bars_parent_id_idx" ON "_home_v_version_evals_bars" USING btree ("_parent_id");
  CREATE INDEX "_home_v_version_proof_numbers_order_idx" ON "_home_v_version_proof_numbers" USING btree ("_order");
  CREATE INDEX "_home_v_version_proof_numbers_parent_id_idx" ON "_home_v_version_proof_numbers" USING btree ("_parent_id");
  CREATE INDEX "_home_v_version_demo_version_demo_project_idx" ON "_home_v" USING btree ("version_demo_project_id");
  CREATE INDEX "_home_v_created_at_idx" ON "_home_v" USING btree ("created_at");
  CREATE INDEX "_home_v_updated_at_idx" ON "_home_v" USING btree ("updated_at");
  CREATE INDEX "_home_v_texts_order_parent" ON "_home_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "_home_v_numbers_order_parent_idx" ON "_home_v_numbers" USING btree ("order","parent_id");
  CREATE INDEX "about_columns_order_idx" ON "about_columns" USING btree ("_order");
  CREATE INDEX "about_columns_parent_id_idx" ON "about_columns" USING btree ("_parent_id");
  CREATE INDEX "about_path_order_idx" ON "about_path" USING btree ("_order");
  CREATE INDEX "about_path_parent_id_idx" ON "about_path" USING btree ("_parent_id");
  CREATE INDEX "_about_v_version_columns_order_idx" ON "_about_v_version_columns" USING btree ("_order");
  CREATE INDEX "_about_v_version_columns_parent_id_idx" ON "_about_v_version_columns" USING btree ("_parent_id");
  CREATE INDEX "_about_v_version_path_order_idx" ON "_about_v_version_path" USING btree ("_order");
  CREATE INDEX "_about_v_version_path_parent_id_idx" ON "_about_v_version_path" USING btree ("_parent_id");
  CREATE INDEX "_about_v_created_at_idx" ON "_about_v" USING btree ("created_at");
  CREATE INDEX "_about_v_updated_at_idx" ON "_about_v" USING btree ("updated_at");
  CREATE INDEX "resume_experience_points_order_idx" ON "resume_experience_points" USING btree ("_order");
  CREATE INDEX "resume_experience_points_parent_id_idx" ON "resume_experience_points" USING btree ("_parent_id");
  CREATE INDEX "resume_experience_order_idx" ON "resume_experience" USING btree ("_order");
  CREATE INDEX "resume_experience_parent_id_idx" ON "resume_experience" USING btree ("_parent_id");
  CREATE INDEX "resume_education_order_idx" ON "resume_education" USING btree ("_order");
  CREATE INDEX "resume_education_parent_id_idx" ON "resume_education" USING btree ("_parent_id");
  CREATE INDEX "_resume_v_version_experience_points_order_idx" ON "_resume_v_version_experience_points" USING btree ("_order");
  CREATE INDEX "_resume_v_version_experience_points_parent_id_idx" ON "_resume_v_version_experience_points" USING btree ("_parent_id");
  CREATE INDEX "_resume_v_version_experience_order_idx" ON "_resume_v_version_experience" USING btree ("_order");
  CREATE INDEX "_resume_v_version_experience_parent_id_idx" ON "_resume_v_version_experience" USING btree ("_parent_id");
  CREATE INDEX "_resume_v_version_education_order_idx" ON "_resume_v_version_education" USING btree ("_order");
  CREATE INDEX "_resume_v_version_education_parent_id_idx" ON "_resume_v_version_education" USING btree ("_parent_id");
  CREATE INDEX "_resume_v_created_at_idx" ON "_resume_v" USING btree ("created_at");
  CREATE INDEX "_resume_v_updated_at_idx" ON "_resume_v" USING btree ("updated_at");
  CREATE INDEX "site_settings_skill_groups_order_idx" ON "site_settings_skill_groups" USING btree ("_order");
  CREATE INDEX "site_settings_skill_groups_parent_id_idx" ON "site_settings_skill_groups" USING btree ("_parent_id");
  CREATE INDEX "site_settings_photo_idx" ON "site_settings" USING btree ("photo_id");
  CREATE INDEX "site_settings_resume_pdf_idx" ON "site_settings" USING btree ("resume_pdf_id");
  CREATE INDEX "site_settings_texts_order_parent" ON "site_settings_texts" USING btree ("order","parent_id");
  CREATE INDEX "_site_settings_v_version_skill_groups_order_idx" ON "_site_settings_v_version_skill_groups" USING btree ("_order");
  CREATE INDEX "_site_settings_v_version_skill_groups_parent_id_idx" ON "_site_settings_v_version_skill_groups" USING btree ("_parent_id");
  CREATE INDEX "_site_settings_v_version_version_photo_idx" ON "_site_settings_v" USING btree ("version_photo_id");
  CREATE INDEX "_site_settings_v_version_version_resume_pdf_idx" ON "_site_settings_v" USING btree ("version_resume_pdf_id");
  CREATE INDEX "_site_settings_v_created_at_idx" ON "_site_settings_v" USING btree ("created_at");
  CREATE INDEX "_site_settings_v_updated_at_idx" ON "_site_settings_v" USING btree ("updated_at");
  CREATE INDEX "_site_settings_v_texts_order_parent" ON "_site_settings_v_texts" USING btree ("order","parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "projects_demo_chapters" CASCADE;
  DROP TABLE "_projects_v_version_demo_chapters" CASCADE;
  DROP TABLE "home_hero_call" CASCADE;
  DROP TABLE "home_flow_steps" CASCADE;
  DROP TABLE "home_process_steps" CASCADE;
  DROP TABLE "home_evals_bars" CASCADE;
  DROP TABLE "home_proof_numbers" CASCADE;
  DROP TABLE "home" CASCADE;
  DROP TABLE "home_texts" CASCADE;
  DROP TABLE "home_numbers" CASCADE;
  DROP TABLE "_home_v_version_hero_call" CASCADE;
  DROP TABLE "_home_v_version_flow_steps" CASCADE;
  DROP TABLE "_home_v_version_process_steps" CASCADE;
  DROP TABLE "_home_v_version_evals_bars" CASCADE;
  DROP TABLE "_home_v_version_proof_numbers" CASCADE;
  DROP TABLE "_home_v" CASCADE;
  DROP TABLE "_home_v_texts" CASCADE;
  DROP TABLE "_home_v_numbers" CASCADE;
  DROP TABLE "about_columns" CASCADE;
  DROP TABLE "about_path" CASCADE;
  DROP TABLE "about" CASCADE;
  DROP TABLE "_about_v_version_columns" CASCADE;
  DROP TABLE "_about_v_version_path" CASCADE;
  DROP TABLE "_about_v" CASCADE;
  DROP TABLE "resume_experience_points" CASCADE;
  DROP TABLE "resume_experience" CASCADE;
  DROP TABLE "resume_education" CASCADE;
  DROP TABLE "resume" CASCADE;
  DROP TABLE "_resume_v_version_experience_points" CASCADE;
  DROP TABLE "_resume_v_version_experience" CASCADE;
  DROP TABLE "_resume_v_version_education" CASCADE;
  DROP TABLE "_resume_v" CASCADE;
  DROP TABLE "site_settings_skill_groups" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "site_settings_texts" CASCADE;
  DROP TABLE "_site_settings_v_version_skill_groups" CASCADE;
  DROP TABLE "_site_settings_v" CASCADE;
  DROP TABLE "_site_settings_v_texts" CASCADE;
  DROP TYPE "public"."enum_home_hero_call_who";
  DROP TYPE "public"."enum_home_flow_steps_icon";
  DROP TYPE "public"."enum__home_v_version_hero_call_who";
  DROP TYPE "public"."enum__home_v_version_flow_steps_icon";`)
}
