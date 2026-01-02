
export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface WhyChooseItem {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface SiteContent {
  nav: {
    home: string;
    services: string;
    portfolio: string;
    contact: string;
    about: string;
  };
  hero: {
    greeting: string;
    name: string;
    title: string;
    description: string;
    cta: string;
  };
  about: {
    title: string;
    description: string;
  };
  servicesTitle: string;
  services: Service[];
  portfolioTitle: string;
  portfolioComingSoon: string;
  whyChooseMeTitle: string;
  whyChooseMeItems: WhyChooseItem[];
  contactTitle: string;
  contactSubtitle: string;
  contactEmail: string;
  contactEmailLabel: string;
  formLabels: {
    name: string;
    subject: string;
    message: string;
    button: string;
    messengerNote: string;
  };
}

export type LanguageCode = string;
