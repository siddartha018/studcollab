export interface Project {
  id: string;
  title: string;
  description: string;
  domain: string;
  duration: string;
  level: string;
  skills: string[];
  coverImage: string;
}

export interface Profile {
  id: string;
  name: string;
  email: string;
  github: string | null;
  linkedin: string | null;
  domain: string | null;
  level: string | null;
  skills?: string[];
  avatar_url: string | null;
}

export interface Mentor {
  id: string;
  name: string;
  domain: string;
  experience: string;
  rate: string;
  achievements: string[];
  avatar: string;
}