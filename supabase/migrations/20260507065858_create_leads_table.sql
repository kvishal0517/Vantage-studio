/*
  # Create leads table for graphic design business contact form

  1. New Tables
    - `leads`
      - `id` (uuid, primary key)
      - `name` (text, required) - full name of the lead
      - `email` (text, required) - contact email
      - `phone` (text, optional) - contact phone number
      - `company` (text, optional) - company or organization name
      - `service` (text, optional) - service they are interested in
      - `budget` (text, optional) - budget range selection
      - `message` (text, required) - project description / message
      - `source` (text, default 'contact_form') - how the lead came in
      - `created_at` (timestamptz, default now())

  2. Security
    - Enable RLS on `leads` table
    - Add policy for anonymous users to insert (public contact form)
    - Add policy for authenticated users (admin) to read all leads

  3. Notes
    - Public contact form submissions do not require authentication
    - Only authenticated admins can read submissions
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text DEFAULT '',
  company text DEFAULT '',
  service text DEFAULT '',
  budget text DEFAULT '',
  message text NOT NULL,
  source text DEFAULT 'contact_form',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a lead"
  ON leads
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read leads"
  ON leads
  FOR SELECT
  TO authenticated
  USING (true);
