/*
  # Initial Schema Setup with Safe Table Creation

  1. Tables
    - Safely creates tables if they don't exist:
      - `profiles`
      - `projects`
      - `project_skills`
      - `mentors`
      - `mentor_achievements`
    
  2. Security
    - Enables RLS on all tables
    - Adds policies for authenticated users
*/

-- Safe table creation using DO block
DO $$ 
BEGIN
    -- Create profiles table if it doesn't exist
    IF NOT EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'profiles') THEN
        CREATE TABLE profiles (
            id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
            name text NOT NULL,
            email text NOT NULL,
            github text,
            linkedin text,
            domain text,
            level text,
            avatar_url text,
            created_at timestamptz DEFAULT now(),
            updated_at timestamptz DEFAULT now()
        );
    END IF;

    -- Create projects table if it doesn't exist
    IF NOT EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'projects') THEN
        CREATE TABLE projects (
            id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
            title text NOT NULL,
            description text,
            domain text,
            duration text,
            level text,
            cover_image text,
            created_by uuid REFERENCES profiles ON DELETE CASCADE,
            created_at timestamptz DEFAULT now(),
            updated_at timestamptz DEFAULT now()
        );
    END IF;

    -- Create project_skills table if it doesn't exist
    IF NOT EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'project_skills') THEN
        CREATE TABLE project_skills (
            id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
            project_id uuid REFERENCES projects ON DELETE CASCADE,
            skill text NOT NULL
        );
    END IF;

    -- Create mentors table if it doesn't exist
    IF NOT EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'mentors') THEN
        CREATE TABLE mentors (
            id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
            profile_id uuid REFERENCES profiles ON DELETE CASCADE,
            experience text NOT NULL,
            rate text NOT NULL,
            created_at timestamptz DEFAULT now(),
            updated_at timestamptz DEFAULT now()
        );
    END IF;

    -- Create mentor_achievements table if it doesn't exist
    IF NOT EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'mentor_achievements') THEN
        CREATE TABLE mentor_achievements (
            id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
            mentor_id uuid REFERENCES mentors ON DELETE CASCADE,
            achievement text NOT NULL
        );
    END IF;
END $$;

-- Safe RLS enabling
DO $$ 
BEGIN
    -- Enable RLS on all tables
    ALTER TABLE IF EXISTS profiles ENABLE ROW LEVEL SECURITY;
    ALTER TABLE IF EXISTS projects ENABLE ROW LEVEL SECURITY;
    ALTER TABLE IF EXISTS project_skills ENABLE ROW LEVEL SECURITY;
    ALTER TABLE IF EXISTS mentors ENABLE ROW LEVEL SECURITY;
    ALTER TABLE IF EXISTS mentor_achievements ENABLE ROW LEVEL SECURITY;
END $$;

-- Safe policy creation
DO $$ 
BEGIN
    -- Profiles policies
    IF NOT EXISTS (SELECT FROM pg_policies WHERE tablename = 'profiles' AND policyname = 'Public profiles are viewable by everyone') THEN
        CREATE POLICY "Public profiles are viewable by everyone"
            ON profiles FOR SELECT
            USING (true);
    END IF;

    IF NOT EXISTS (SELECT FROM pg_policies WHERE tablename = 'profiles' AND policyname = 'Users can update own profile') THEN
        CREATE POLICY "Users can update own profile"
            ON profiles FOR UPDATE
            USING (auth.uid() = id);
    END IF;

    -- Projects policies
    IF NOT EXISTS (SELECT FROM pg_policies WHERE tablename = 'projects' AND policyname = 'Projects are viewable by everyone') THEN
        CREATE POLICY "Projects are viewable by everyone"
            ON projects FOR SELECT
            USING (true);
    END IF;

    IF NOT EXISTS (SELECT FROM pg_policies WHERE tablename = 'projects' AND policyname = 'Authenticated users can create projects') THEN
        CREATE POLICY "Authenticated users can create projects"
            ON projects FOR INSERT
            WITH CHECK (auth.role() = 'authenticated');
    END IF;

    IF NOT EXISTS (SELECT FROM pg_policies WHERE tablename = 'projects' AND policyname = 'Users can update own projects') THEN
        CREATE POLICY "Users can update own projects"
            ON projects FOR UPDATE
            USING (auth.uid() = created_by);
    END IF;

    -- Project skills policies
    IF NOT EXISTS (SELECT FROM pg_policies WHERE tablename = 'project_skills' AND policyname = 'Project skills are viewable by everyone') THEN
        CREATE POLICY "Project skills are viewable by everyone"
            ON project_skills FOR SELECT
            USING (true);
    END IF;

    IF NOT EXISTS (SELECT FROM pg_policies WHERE tablename = 'project_skills' AND policyname = 'Project creators can manage skills') THEN
        CREATE POLICY "Project creators can manage skills"
            ON project_skills FOR ALL
            USING (
                auth.uid() IN (
                    SELECT created_by FROM projects WHERE id = project_id
                )
            );
    END IF;

    -- Mentors policies
    IF NOT EXISTS (SELECT FROM pg_policies WHERE tablename = 'mentors' AND policyname = 'Mentors are viewable by everyone') THEN
        CREATE POLICY "Mentors are viewable by everyone"
            ON mentors FOR SELECT
            USING (true);
    END IF;

    IF NOT EXISTS (SELECT FROM pg_policies WHERE tablename = 'mentors' AND policyname = 'Users can manage own mentor profile') THEN
        CREATE POLICY "Users can manage own mentor profile"
            ON mentors FOR ALL
            USING (auth.uid() = profile_id);
    END IF;

    -- Mentor achievements policies
    IF NOT EXISTS (SELECT FROM pg_policies WHERE tablename = 'mentor_achievements' AND policyname = 'Mentor achievements are viewable by everyone') THEN
        CREATE POLICY "Mentor achievements are viewable by everyone"
            ON mentor_achievements FOR SELECT
            USING (true);
    END IF;

    IF NOT EXISTS (SELECT FROM pg_policies WHERE tablename = 'mentor_achievements' AND policyname = 'Mentors can manage own achievements') THEN
        CREATE POLICY "Mentors can manage own achievements"
            ON mentor_achievements FOR ALL
            USING (
                auth.uid() IN (
                    SELECT profile_id FROM mentors WHERE id = mentor_id
                )
            );
    END IF;
END $$;