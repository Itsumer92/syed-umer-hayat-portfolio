import {
  InquiryRecord,
  PortfolioProject,
  ProjectDiscipline,
  SkillCategory,
  SkillItem,
} from '../data/portfolioData';

export type DisciplineFilter = 'All' | ProjectDiscipline;

export const DISCIPLINE_FILTERS: DisciplineFilter[] = [
  'All',
  'Systems',
  'Product',
  'Interactive',
  'Architecture',
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Ecommerce & Ops',
  'YouTube & Growth',
  'AI & Creative',
];

export interface InquiryFormInput {
  name: string;
  email: string;
  channelOrStoreUrl?: string;
  scope?: string;
  budget?: string;
  message: string;
}

export interface InquiryValidationErrors {
  name?: string;
  email?: string;
  channelOrStoreUrl?: string;
  message?: string;
}

export interface ProjectDraftInput {
  title: string;
  client: string;
  year: string;
  discipline: ProjectDiscipline;
  role: string;
  outcomeMetric: string;
  summary: string;
  stackText: string;
  featured: boolean;
}

export interface ProjectDraftErrors {
  title?: string;
  client?: string;
  year?: string;
  outcomeMetric?: string;
  summary?: string;
}

export function filterProjects(
  projects: PortfolioProject[],
  discipline: DisciplineFilter
): PortfolioProject[] {
  if (discipline === 'All') {
    return projects;
  }
  return projects.filter((project) => project.discipline === discipline);
}

export function filterSkills(
  skills: SkillItem[],
  category: SkillCategory
): SkillItem[] {
  if (category === 'All') {
    return skills;
  }
  return skills.filter((skill) => skill.category === category);
}

export function getDisciplineCounts(
  projects: PortfolioProject[]
): Record<DisciplineFilter, number> {
  const counts: Record<DisciplineFilter, number> = {
    All: projects.length,
    Systems: 0,
    Product: 0,
    Interactive: 0,
    Architecture: 0,
  };

  for (const project of projects) {
    counts[project.discipline] += 1;
  }

  return counts;
}

export function validateInquiryForm(
  input: InquiryFormInput
): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedUrl = (input.channelOrStoreUrl ?? '').trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!trimmedEmail || !emailPattern.test(trimmedEmail)) {
    errors.email = 'Please provide a valid email address.';
  }

  if (trimmedUrl.length > 0) {
    const looksLikeUrl =
      /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/\S*)?$/.test(trimmedUrl) ||
      /^@[a-zA-Z0-9._-]{2,}$/.test(trimmedUrl);
    if (!looksLikeUrl) {
      errors.channelOrStoreUrl =
        'Enter a valid website URL (e.g., https://store.com) or @handle.';
    }
  }

  if (trimmedMessage.length < 15) {
    errors.message = 'Please tell me about your project (at least 15 characters).';
  }

  return errors;
}

export function createInquiryRecord(input: InquiryFormInput): InquiryRecord {
  const now = new Date();
  const isoDate = now.toISOString().slice(0, 10);
  const trimmedUrl = (input.channelOrStoreUrl ?? '').trim();

  return {
    id: `inq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: input.name.trim(),
    email: input.email.trim(),
    channelOrStoreUrl: trimmedUrl || undefined,
    scope: (input.scope ?? '').trim() || 'Discovery Audit',
    budget: (input.budget ?? '').trim() || 'To be discussed',
    message: input.message.trim(),
    submittedAt: isoDate,
    status: 'New',
  };
}

export function validateProjectDraft(
  input: ProjectDraftInput
): ProjectDraftErrors {
  const errors: ProjectDraftErrors = {};

  if (input.title.trim().length < 3) {
    errors.title = 'Project title must be at least 3 characters.';
  }
  if (input.client.trim().length < 2) {
    errors.client = 'Client or organization name is required.';
  }
  if (!/^\d{4}$/.test(input.year.trim())) {
    errors.year = 'Enter a 4-digit year (e.g., 2026).';
  }
  if (input.outcomeMetric.trim().length < 5) {
    errors.outcomeMetric = 'Add a concise measurable outcome.';
  }
  if (input.summary.trim().length < 15) {
    errors.summary = 'Provide a project summary of at least 15 characters.';
  }

  return errors;
}

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function createProjectFromDraft(
  draft: ProjectDraftInput,
  existingSlugs: string[]
): PortfolioProject {
  const baseSlug = slugifyTitle(draft.title) || 'project';
  let slug = baseSlug;
  let counter = 2;
  while (existingSlugs.includes(slug)) {
    slug = `${baseSlug}-${counter}`;
    counter += 1;
  }

  const parsedStack = draft.stackText
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  return {
    id: `proj-custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    slug,
    title: draft.title.trim(),
    client: draft.client.trim(),
    year: draft.year.trim(),
    discipline: draft.discipline,
    role: draft.role.trim() || 'YouTube & Shopify Specialist',
    timeline: 'Custom Engagement',
    outcomeMetric: draft.outcomeMetric.trim(),
    summary: draft.summary.trim(),
    challenge:
      'Engineered to solve high-stakes growth and ecommerce operational requirements reliably.',
    architecture:
      'Delivered as a repeatable, metrics-driven system combining AI workflows and hands-on execution.',
    deliverables: [
      'Growth & Operations Audit',
      'Production Implementation',
      'Ongoing Reporting & Optimization',
    ],
    stack: parsedStack.length > 0 ? parsedStack : ['Shopify', 'YouTube SEO', 'AI Tools'],
    featured: draft.featured,
    liveUrl: `https://syedcore.dev/work/${slug}`,
    isCustom: true,
  };
}
