-- Enable the required extensions
create extension if not exists "uuid-ossp";

-- Core Types
create type user_role as enum ('owner', 'admin', 'member');
create type client_status as enum ('lead', 'contacted', 'awaiting_info', 'qualified', 'active', 'inactive', 'completed', 'archived');
create type preferred_channel as enum ('email', 'phone', 'whatsapp', 'other');
create type form_status as enum ('draft', 'published', 'paused', 'archived');
create type form_field_type as enum (
  'short_text', 'long_text', 'email', 'phone', 'number', 'url', 
  'date', 'address', 'dropdown', 'radio', 'checkboxes', 
  'multiple_choice', 'file_upload', 'consent', 'section', 'info'
);
create type project_status as enum (
  'inquiry', 'awaiting_info', 'proposal_sent', 'awaiting_deposit', 
  'planning', 'in_progress', 'client_review', 'revision', 
  'completed', 'on_hold', 'cancelled'
);
create type project_priority as enum ('low', 'medium', 'high', 'urgent');
create type milestone_status as enum ('not_started', 'in_progress', 'awaiting_client', 'completed', 'delayed', 'cancelled');
create type task_status as enum ('todo', 'in_progress', 'waiting', 'completed', 'cancelled');
create type task_priority as enum ('low', 'medium', 'high', 'urgent');
create type meeting_status as enum ('scheduled', 'completed', 'cancelled');
create type payment_status as enum ('pending', 'confirmed', 'failed', 'refunded', 'cancelled');
create type comm_type as enum ('phone', 'whatsapp', 'email', 'meeting', 'video', 'in_person', 'other');

-- Create Profiles Table (extends auth.users)
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  avatar_url text,
  phone text,
  timezone text default 'Africa/Accra',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Create Organizations Table
create table organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  logo_url text,
  email text,
  phone text,
  website text,
  address text,
  default_currency text default 'GHS',
  timezone text default 'Africa/Accra',
  brand_color text default '#2563eb',
  form_cover_url text,
  form_footer_text text,
  email_signature text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Create Organization Members Table
create table organization_members (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade not null,
  user_id uuid references profiles(id) on delete cascade not null,
  role user_role not null default 'member',
  created_at timestamptz default now(),
  unique(organization_id, user_id)
);

-- Create Clients Table
create table clients (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade not null,
  first_name text not null,
  last_name text not null,
  display_name text,
  email text,
  primary_phone text,
  alt_phone text,
  whatsapp text,
  preferred_channel preferred_channel default 'email',
  company_name text,
  job_title text,
  profile_image_url text,
  company_logo_url text,
  website text,
  country text,
  region text,
  city text,
  address text,
  social_links jsonb default '{}'::jsonb,
  referral_source text,
  status client_status default 'lead',
  internal_notes text,
  created_by uuid references profiles(id) on delete set null,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  last_activity_at timestamptz,
  deleted_at timestamptz
);

create index clients_org_id_idx on clients(organization_id);
create index clients_email_idx on clients(email);
create index clients_status_idx on clients(status);

-- Create Tags Table
create table tags (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade not null,
  name text not null,
  color text,
  unique(organization_id, name)
);

-- Create Client Tags Table
create table client_tags (
  client_id uuid references clients(id) on delete cascade,
  tag_id uuid references tags(id) on delete cascade,
  primary key (client_id, tag_id)
);

-- Create Forms Table
create table forms (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade not null,
  title text not null,
  description text,
  internal_label text,
  status form_status default 'draft',
  template_key text,
  settings jsonb default '{}'::jsonb,
  created_by uuid references profiles(id) on delete set null,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  published_at timestamptz,
  deleted_at timestamptz
);

-- Create Form Fields Table
create table form_fields (
  id uuid primary key default gen_random_uuid(),
  form_id uuid references forms(id) on delete cascade not null,
  field_type form_field_type not null,
  label text not null,
  placeholder text,
  help_text text,
  is_required boolean default false,
  sort_order integer not null,
  options jsonb,
  validation_rules jsonb,
  settings jsonb,
  created_at timestamptz default now()
);

create index form_fields_form_id_sort_idx on form_fields(form_id, sort_order);

-- Create Form Links Table
create table form_links (
  id uuid primary key default gen_random_uuid(),
  form_id uuid references forms(id) on delete cascade not null,
  token text unique not null,
  expires_at timestamptz,
  max_submissions integer,
  submission_count integer default 0,
  is_active boolean default true,
  created_at timestamptz default now()
);

-- Create Form Submissions Table
create table form_submissions (
  id uuid primary key default gen_random_uuid(),
  form_link_id uuid references form_links(id) on delete cascade not null,
  form_id uuid references forms(id) on delete cascade not null,
  organization_id uuid references organizations(id) on delete cascade not null,
  client_id uuid references clients(id) on delete set null,
  status text default 'submitted',
  form_snapshot jsonb,
  submitted_at timestamptz default now(),
  ip_address inet,
  user_agent text,
  partial_token text,
  started_at timestamptz,
  created_at timestamptz default now()
);

-- Create Form Submission Values Table
create table form_submission_values (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid references form_submissions(id) on delete cascade not null,
  field_id uuid references form_fields(id) on delete cascade not null,
  field_label text not null,
  field_type form_field_type not null,
  value_text text,
  value_number numeric,
  value_date date,
  value_boolean boolean,
  value_json jsonb,
  file_ids uuid[]
);

-- Create Projects Table
create table projects (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade not null,
  client_id uuid references clients(id) on delete cascade not null,
  name text not null,
  description text,
  project_type text,
  status project_status default 'inquiry',
  priority project_priority default 'medium',
  start_date date,
  expected_completion date,
  actual_completion date,
  budget numeric(12,2),
  currency text default 'GHS',
  amount_paid numeric(12,2) default 0,
  requirements text,
  deliverables text,
  technologies text[],
  internal_notes text,
  github_url text,
  design_url text,
  staging_url text,
  production_url text,
  created_by uuid references profiles(id) on delete set null,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  deleted_at timestamptz
);

-- Create Project Milestones Table
create table project_milestones (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade not null,
  project_id uuid references projects(id) on delete cascade not null,
  title text not null,
  description text,
  status milestone_status default 'not_started',
  due_date date,
  completion_date date,
  responsible_user_id uuid references profiles(id) on delete set null,
  is_client_visible boolean default false,
  sort_order integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Create Meetings Table
create table meetings (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade not null,
  client_id uuid references clients(id) on delete cascade,
  project_id uuid references projects(id) on delete cascade,
  title text not null,
  date_time timestamptz not null,
  duration_minutes integer,
  location text,
  meeting_url text,
  agenda text,
  notes text,
  decisions text,
  status meeting_status default 'scheduled',
  created_by uuid references profiles(id) on delete set null,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  deleted_at timestamptz
);

-- Create Tasks Table
create table tasks (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade not null,
  client_id uuid references clients(id) on delete cascade,
  project_id uuid references projects(id) on delete cascade,
  milestone_id uuid references project_milestones(id) on delete cascade,
  meeting_id uuid references meetings(id) on delete cascade,
  title text not null,
  description text,
  status task_status default 'todo',
  priority task_priority default 'medium',
  due_date date,
  completion_date date,
  assigned_to uuid references profiles(id) on delete set null,
  created_by uuid references profiles(id) on delete set null,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  deleted_at timestamptz
);

-- Create Files Table
create table files (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade not null,
  original_name text not null,
  storage_path text not null,
  file_type text not null,
  file_size bigint not null,
  mime_type text,
  description text,
  uploaded_by uuid references profiles(id) on delete set null,
  client_id uuid references clients(id) on delete cascade,
  project_id uuid references projects(id) on delete cascade,
  milestone_id uuid references project_milestones(id) on delete cascade,
  task_id uuid references tasks(id) on delete cascade,
  meeting_id uuid references meetings(id) on delete cascade,
  submission_id uuid references form_submissions(id) on delete cascade,
  created_at timestamptz default now(),
  deleted_at timestamptz
);

-- Create Payments Table
create table payments (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade not null,
  client_id uuid references clients(id) on delete cascade not null,
  project_id uuid references projects(id) on delete cascade,
  title text not null,
  amount numeric(12,2) not null,
  currency text default 'GHS',
  payment_method text,
  payment_date date,
  transaction_ref text,
  status payment_status default 'pending',
  internal_note text,
  created_by uuid references profiles(id) on delete set null,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  deleted_at timestamptz
);

-- Add file link for receipts
alter table files add column payment_id uuid references payments(id) on delete cascade;

-- Create Notes Table
create table notes (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade not null,
  client_id uuid references clients(id) on delete cascade,
  project_id uuid references projects(id) on delete cascade,
  content text not null,
  is_pinned boolean default false,
  created_by uuid references profiles(id) on delete set null,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  deleted_at timestamptz
);

alter table files add column note_id uuid references notes(id) on delete cascade;

-- Create Communication Logs Table
create table communication_logs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade not null,
  client_id uuid references clients(id) on delete cascade not null,
  project_id uuid references projects(id) on delete cascade,
  comm_type comm_type not null,
  summary text not null,
  outcome text,
  follow_up_date date,
  comm_date timestamptz not null,
  created_by uuid references profiles(id) on delete set null,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  deleted_at timestamptz
);

-- Create Activities Table
create table activities (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade not null,
  actor_id uuid references profiles(id) on delete set null,
  action text not null,
  description text not null,
  entity_type text not null,
  entity_id uuid not null,
  metadata jsonb default '{}'::jsonb,
  client_id uuid references clients(id) on delete cascade,
  project_id uuid references projects(id) on delete cascade,
  created_at timestamptz default now()
);

-- Create Notifications Table
create table notifications (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade not null,
  user_id uuid references profiles(id) on delete cascade not null,
  title text not null,
  message text not null,
  type text not null,
  entity_type text,
  entity_id uuid,
  is_read boolean default false,
  created_at timestamptz default now(),
  dismissed_at timestamptz
);

-- Create Audit Logs Table
create table audit_logs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  user_id uuid references profiles(id) on delete set null,
  action text not null,
  entity_type text,
  entity_id uuid,
  old_values jsonb,
  new_values jsonb,
  ip_address inet,
  user_agent text,
  created_at timestamptz default now()
);

-- Create App Settings Table
create table app_settings (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade unique not null,
  form_defaults jsonb default '{}'::jsonb,
  notification_prefs jsonb default '{}'::jsonb,
  email_notification_prefs jsonb default '{}'::jsonb,
  file_upload_max_size integer default 10485760,
  allowed_file_types text[],
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Timestamp update functions
create or replace function update_updated_at_column()
returns trigger as $$
begin
    new.updated_at = now();
    return new;
end;
$$ language 'plpgsql';

-- Add triggers to necessary tables
create trigger update_profiles_updated_at before update on profiles for each row execute procedure update_updated_at_column();
create trigger update_organizations_updated_at before update on organizations for each row execute procedure update_updated_at_column();
create trigger update_clients_updated_at before update on clients for each row execute procedure update_updated_at_column();
create trigger update_forms_updated_at before update on forms for each row execute procedure update_updated_at_column();
create trigger update_projects_updated_at before update on projects for each row execute procedure update_updated_at_column();
create trigger update_project_milestones_updated_at before update on project_milestones for each row execute procedure update_updated_at_column();
create trigger update_tasks_updated_at before update on tasks for each row execute procedure update_updated_at_column();
create trigger update_meetings_updated_at before update on meetings for each row execute procedure update_updated_at_column();
create trigger update_payments_updated_at before update on payments for each row execute procedure update_updated_at_column();
create trigger update_notes_updated_at before update on notes for each row execute procedure update_updated_at_column();
create trigger update_communication_logs_updated_at before update on communication_logs for each row execute procedure update_updated_at_column();
create trigger update_app_settings_updated_at before update on app_settings for each row execute procedure update_updated_at_column();
