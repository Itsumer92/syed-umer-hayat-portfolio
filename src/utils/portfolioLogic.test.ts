import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_PROJECTS, SKILL_ITEMS } from '../data/portfolioData';
import {
  createInquiryRecord,
  createProjectFromDraft,
  filterProjects,
  filterSkills,
  getDisciplineCounts,
  slugifyTitle,
  validateInquiryForm,
  validateProjectDraft,
} from './portfolioLogic';

test('filterProjects returns all projects for All and filters accurately by discipline', () => {
  assert.equal(filterProjects(INITIAL_PROJECTS, 'All').length, INITIAL_PROJECTS.length);

  const interactive = filterProjects(INITIAL_PROJECTS, 'Interactive');
  assert.equal(interactive.length, 1);
  assert.equal(interactive[0].slug, 'youtube-automation-growth-engine');

  const product = filterProjects(INITIAL_PROJECTS, 'Product');
  assert.equal(product.length, 1);
  assert.equal(product[0].slug, 'shopify-store-operations-va');
});

test('filterSkills filters cleanly across Ecommerce, YouTube, and AI categories', () => {
  assert.equal(filterSkills(SKILL_ITEMS, 'All').length, 11);
  const growth = filterSkills(SKILL_ITEMS, 'YouTube & Growth');
  assert.equal(growth.length, 3);
  assert.ok(growth.some((s) => s.name === 'YouTube SEO'));
  assert.ok(growth.some((s) => s.name === 'Facebook Ads'));
  assert.ok(growth.some((s) => s.name === 'Reels Monetization'));
});

test('getDisciplineCounts sums cleanly to total project count', () => {
  const counts = getDisciplineCounts(INITIAL_PROJECTS);
  assert.equal(counts.All, 4);
  assert.equal(
    counts.Systems + counts.Product + counts.Interactive + counts.Architecture,
    counts.All
  );
});

test('validateInquiryForm validates required fields and optional channel/store URL', () => {
  const emptyErrors = validateInquiryForm({
    name: '',
    email: 'invalid-email',
    channelOrStoreUrl: 'not a valid url!!!',
    message: 'too short',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.channelOrStoreUrl);
  assert.ok(emptyErrors.message);

  const validWithHandle = validateInquiryForm({
    name: 'Amina Farooq',
    email: 'amina@atlasstore.co',
    channelOrStoreUrl: '@HOADramaStories1',
    message: 'We want help scaling our YouTube automation workflow and Shopify store.',
  });
  assert.deepEqual(validWithHandle, {});

  const validNoUrl = validateInquiryForm({
    name: 'Bilal Khan',
    email: 'bilal@brandshop.pk',
    channelOrStoreUrl: '',
    message: 'Looking for Shopify store setup, theme customization, and daily VA support.',
  });
  assert.deepEqual(validNoUrl, {});
});

test('createInquiryRecord trims fields, preserves optional URL, and assigns default status New', () => {
  const record = createInquiryRecord({
    name: '  Amina Farooq  ',
    email: '  amina@atlasstore.co ',
    channelOrStoreUrl: '  https://atlasstore.com  ',
    scope: 'Facebook Ads Consultation',
    message: '  Need full Facebook Ads management and Shopify conversion support.  ',
  });
  assert.equal(record.name, 'Amina Farooq');
  assert.equal(record.email, 'amina@atlasstore.co');
  assert.equal(record.channelOrStoreUrl, 'https://atlasstore.com');
  assert.equal(record.scope, 'Facebook Ads Consultation');
  assert.equal(record.status, 'New');
  assert.match(record.submittedAt, /^\d{4}-\d{2}-\d{2}$/);
});

test('validateProjectDraft and createProjectFromDraft enforce required meta fields and unique slugs', () => {
  const badDraftErrors = validateProjectDraft({
    title: 'Hi',
    client: '',
    year: '26',
    discipline: 'Systems',
    role: '',
    outcomeMetric: 'Fast',
    summary: 'Short',
    stackText: '',
    featured: false,
  });
  assert.ok(badDraftErrors.title);
  assert.ok(badDraftErrors.client);
  assert.ok(badDraftErrors.year);
  assert.ok(badDraftErrors.outcomeMetric);
  assert.ok(badDraftErrors.summary);

  assert.equal(slugifyTitle('Shopify Scale v2!'), 'shopify-scale-v2');

  const created = createProjectFromDraft(
    {
      title: 'Shopify Storefront Setup & Daily Operations',
      client: 'Frontier Goods',
      year: '2026',
      discipline: 'Product',
      role: 'Shopify VA',
      outcomeMetric: '42% faster order fulfillment turnaround',
      summary: 'Complete Shopify theme customization, catalog uploads, and daily ticket management.',
      stackText: 'Shopify, Customer Support, Excel',
      featured: true,
    },
    ['shopify-storefront-setup-daily-operations']
  );

  assert.equal(created.slug, 'shopify-storefront-setup-daily-operations-2');
  assert.deepEqual(created.stack, ['Shopify', 'Customer Support', 'Excel']);
  assert.equal(created.featured, true);
  assert.equal(created.isCustom, true);
});
