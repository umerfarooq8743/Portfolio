import type { ProcessStep, Reason, Service } from '../types/audience'

/*
 * Content for the client (project) view. Every claim here must be backed by
 * the projects and experience in profile.ts — no invented clients, numbers or links.
 */

export const services: Service[] = [
  {
    title: 'SaaS & ERP platforms',
    body: 'Multi-tenant systems with roles, permissions, accounting and reporting — built to run a business every working day.',
    tags: ['Multi-tenant', 'RBAC', 'Double-entry', 'POS'],
  },
  {
    title: 'Integrations that don’t break',
    body: 'Couriers, marketplaces, payments and messaging behind one clean interface — with retries, logs and reconciliation built in.',
    tags: ['20+ couriers', 'Shopify', 'Daraz', 'Stripe', 'WhatsApp'],
  },
  {
    title: 'AI on your own data',
    body: 'WhatsApp agents and plain-language reporting that answer from live business data — with guardrails, not guesswork.',
    tags: ['OpenAI API', 'AI agents', 'Tool-calling'],
  },
  {
    title: 'Dashboards, websites & internal tools',
    body: 'Fast, permission-aware screens your team enjoys using — data grids, reports, booking flows, catering and business websites with their own CMS.',
    tags: ['Angular', 'React', 'Next.js', 'AG Grid'],
  },
]

export const processSteps: ProcessStep[] = [
  {
    title: 'Discover',
    body: 'I learn your workflow, your users and your data, then write down the scope so we agree on what “done” means.',
  },
  {
    title: 'Design',
    body: 'Data model, flows and key screens come first — so expensive mistakes get fixed on paper, not in code.',
  },
  {
    title: 'Build',
    body: 'Small releases you can click through, with short written updates — you always know where things stand.',
  },
  {
    title: 'Launch & support',
    body: 'Deployment, monitoring and documentation — plus support after go-live, when real users arrive.',
  },
]

export const reasons: Reason[] = [
  {
    title: 'Database to UI ownership',
    body: 'One person accountable for the data model, the APIs and every screen — designed once, not stitched together.',
  },
  {
    title: 'Integration-heavy experience',
    body: '20+ couriers, Shopify, WooCommerce, Daraz, Stripe, WhatsApp, email and SMS — with retries, logs and reconciliation.',
  },
  {
    title: 'Practical AI, with guardrails',
    body: 'Agents and reporting that work on live business data, with the right tools and the right limits.',
  },
  {
    title: 'Tested and documented',
    body: 'CI test suites, audit trails and activity logs — the 112 tests in Manifest ERP run on every push.',
  },
]
