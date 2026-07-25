export type Locale = "en" | "pt-br";

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  outcome: string;
  trace: string[];
  technologies: string[];
  repositoryUrl: string;
  productUrl?: string;
  image?: ProjectImage;
}

export interface ExpertiseGroup {
  title: string;
  description: string;
  technologies: string[];
}

export interface PortfolioContent {
  locale: Locale;
  htmlLang: string;
  path: "/" | "/pt-br";
  alternatePath: "/" | "/pt-br";
  metadata: {
    title: string;
    description: string;
  };
  navigation: {
    work: string;
    expertise: string;
    writing: string;
    contact: string;
    menu: string;
    languageLabel: string;
    alternateLanguage: string;
    skipToContent: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    introduction: string;
    location: string;
    primaryAction: string;
    secondaryAction: string;
    systemLabel: string;
    systemTrace: string[];
    systemPrinciple: string;
  };
  work: {
    eyebrow: string;
    title: string;
    introduction: string;
    repositoryLabel: string;
    productLabel: string;
    architectureLabel: string;
    technologyLabel: string;
  };
  projects: Project[];
  expertise: {
    eyebrow: string;
    title: string;
    introduction: string;
    groups: ExpertiseGroup[];
  };
  writing: {
    eyebrow: string;
    title: string;
    description: string;
    status: string;
    action: string;
    url: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    emailLabel: string;
    linkedinLabel: string;
    githubLabel: string;
  };
  footer: string;
}
