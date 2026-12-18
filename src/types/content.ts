export type ExternalLink = {
  label: string;
  href: string;
};

export type ProfileAvatar = {
  src: string;
  alt: string;
};

export type Profile = {
  name: string;
  headline: string;
  location: string;
  email: string;
  summary: string;
  avatar: ProfileAvatar;
  proficiencies: readonly string[];
  license: {
    title: string;
    issuer: string;
    href: string;
  };
  links: {
    github: ExternalLink;
    linkedin: ExternalLink;
  };
  resume: {
    fileName: string;
    href: string;
  };
};

export type Experience = {
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  current: boolean;
  highlights: readonly string[];
};

export type Project = {
  name: string;
  tag?: string;
  description: string;
  context?: string;
  technologies: readonly string[];
  link: ExternalLink;
};

export type SkillGroup = {
  title: string;
  items: readonly string[];
};

export type Education = {
  institution: string;
  degree: string;
  start: string;
  end: string;
};

export type Certification = {
  name: string;
  issuer: string;
  description: string;
  link: ExternalLink;
};

export type Stat = {
  value: string;
  label: string;
};
