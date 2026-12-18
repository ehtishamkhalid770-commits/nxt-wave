CREATE TABLE public.contact_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  full_name text NOT NULL,
  business_email text NOT NULL,
  company_name text NOT NULL,
  country text NOT NULL,
  website_url text,
  service_required text NOT NULL,
  estimated_budget text,
  project_details text NOT NULL,
  source_page text,
  flagged_as_spam boolean NOT NULL DEFAULT false
);
GRANT ALL ON public.contact_enquiries TO service_role;
ALTER TABLE public.contact_enquiries ENABLE ROW LEVEL SECURITY;
CREATE INDEX contact_enquiries_created_at_idx ON public.contact_enquiries (created_at DESC);

CREATE TABLE public.remote_resource_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  full_name text NOT NULL,
  business_email text NOT NULL,
  company_name text NOT NULL,
  country text NOT NULL,
  website_url text,
  required_role text NOT NULL,
  number_of_resources integer NOT NULL,
  experience_level text NOT NULL,
  engagement_type text NOT NULL,
  expected_start_date date,
  additional_requirements text,
  source_page text,
  flagged_as_spam boolean NOT NULL DEFAULT false
);
GRANT ALL ON public.remote_resource_enquiries TO service_role;
ALTER TABLE public.remote_resource_enquiries ENABLE ROW LEVEL SECURITY;
CREATE INDEX remote_resource_enquiries_created_at_idx ON public.remote_resource_enquiries (created_at DESC);