import { defineType, defineField, defineArrayMember } from 'sanity'
import { HomeIcon } from '@sanity/icons'

export const homepage = defineType({
  name: 'homepage',
  title: 'Homepage',
  type: 'document',
  icon: HomeIcon,
  // Singleton — only one document of this type should exist
  groups: [
    { name: 'hero',         title: '① Hero',              default: true },
    { name: 'stats',        title: '② Stats Bar' },
    { name: 'welcome',      title: '③ Welcome Section' },
    { name: 'whyChoose',    title: '④ Why Choose Us' },
    { name: 'pcd',          title: '⑤ PCD Franchise' },
    { name: 'quality',      title: '⑥ Quality & Certs' },
    { name: 'testimonials', title: '⑦ Testimonials' },
    { name: 'cta',          title: '⑧ Bottom CTA' },
    { name: 'seo',          title: 'SEO' },
  ],

  fields: [

    // ── ① HERO ────────────────────────────────────────────────────────────────
    defineField({
      name: 'heroTag',
      title: 'Hero Tag Line',
      type: 'string',
      group: 'hero',
      description: 'Small label above the main title. e.g. "Welcome to"',
      initialValue: 'Welcome to',
    }),
    defineField({
      name: 'heroTitle',
      title: 'Hero Title',
      type: 'string',
      group: 'hero',
      initialValue: 'Mcbrex Lifesciences',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'heroDescription',
      title: 'Hero Description',
      type: 'text',
      rows: 3,
      group: 'hero',
      initialValue:
        'Your trusted partner in pharmaceuticals since 2018. We deliver 552+ WHO-GMP certified products across 6 divisions, 17 therapeutic categories, and 383 active molecules. ISO 9001:2015 certified.',
    }),
    defineField({
      name: 'heroPrimaryButtonLabel',
      title: 'Primary Button Label',
      type: 'string',
      group: 'hero',
      initialValue: 'Explore 552+ Products',
    }),
    defineField({
      name: 'heroPrimaryButtonLink',
      title: 'Primary Button Link',
      type: 'string',
      group: 'hero',
      initialValue: '/products',
    }),
    defineField({
      name: 'heroSecondaryButtonLabel',
      title: 'Secondary Button Label',
      type: 'string',
      group: 'hero',
      initialValue: 'Contact Us',
    }),
    defineField({
      name: 'heroSecondaryButtonLink',
      title: 'Secondary Button Link',
      type: 'string',
      group: 'hero',
      initialValue: '/contact',
    }),
    defineField({
      name: 'heroBackgroundImage',
      title: 'Hero Background Image',
      type: 'image',
      group: 'hero',
      options: { hotspot: true },
      description: 'Large background image for the hero section.',
    }),

    // ── ② STATS BAR ──────────────────────────────────────────────────────────
    defineField({
      name: 'stats',
      title: 'Stat Items',
      type: 'array',
      group: 'stats',
      description: 'The 4 animated counters shown in the black stats bar.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'statItem',
          fields: [
            defineField({ name: 'number',  title: 'Number',        type: 'number',  validation: (r) => r.required() }),
            defineField({ name: 'suffix',  title: 'Suffix',        type: 'string',  description: 'e.g. "+" or leave blank' }),
            defineField({ name: 'label',   title: 'Label',         type: 'string',  validation: (r) => r.required() }),
          ],
          preview: {
            select: { title: 'number', subtitle: 'label' },
            prepare({ title, subtitle }) {
              return { title: String(title), subtitle }
            },
          },
        }),
      ],
      initialValue: [
        { number: 552, suffix: '+', label: 'WHO GMP Certified Products' },
        { number: 6,   suffix: '+', label: 'Divisions' },
        { number: 383, suffix: '',  label: 'Active Molecules' },
        { number: 17,  suffix: '',  label: 'Therapeutic Categories' },
      ],
    }),

    // ── ③ WELCOME SECTION ────────────────────────────────────────────────────
    defineField({
      name: 'welcomeTitle',
      title: 'Welcome Section Title',
      type: 'string',
      group: 'welcome',
      initialValue: 'McBrex Lifesciences',
    }),
    defineField({
      name: 'welcomeSubtitle',
      title: 'Subtitle Below Title',
      type: 'string',
      group: 'welcome',
      description: 'e.g. "(Trusted Since 2018)"',
      initialValue: '(Trusted Since 2018)',
    }),
    defineField({
      name: 'welcomeBody',
      title: 'Welcome Body Text',
      type: 'text',
      rows: 4,
      group: 'welcome',
    }),
    defineField({
      name: 'welcomeBadges',
      title: 'Badge Pills',
      type: 'array',
      group: 'welcome',
      description: 'The red badge chips shown below the welcome text.',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'icon',  title: 'FontAwesome Class', type: 'string', description: 'e.g. fas fa-certificate' }),
            defineField({ name: 'label', title: 'Label',             type: 'string' }),
          ],
          preview: { select: { title: 'label' } },
        }),
      ],
      initialValue: [
        { icon: 'fas fa-certificate', label: 'ISO & WHO-GMP Certified' },
        { icon: 'fas fa-award',       label: '552+ Products' },
        { icon: 'fas fa-flask',       label: '383 Molecules' },
      ],
    }),

    // ── ④ WHY CHOOSE US ──────────────────────────────────────────────────────
    defineField({
      name: 'whyChooseTitle',
      title: 'Section Title',
      type: 'string',
      group: 'whyChoose',
      initialValue: 'Why Choose McBrex Lifesciences?',
    }),
    defineField({
      name: 'whyChooseSubtitle',
      title: 'Section Subtitle',
      type: 'string',
      group: 'whyChoose',
      initialValue: 'We are committed to delivering excellence in every aspect of our pharmaceutical business.',
    }),
    defineField({
      name: 'whyChooseCards',
      title: 'Feature Cards',
      type: 'array',
      group: 'whyChoose',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'icon',        title: 'FontAwesome Icon Class', type: 'string', description: 'e.g. fas fa-shield-alt' }),
            defineField({ name: 'heading',     title: 'Heading',  type: 'string' }),
            defineField({ name: 'description', title: 'Description', type: 'text', rows: 2 }),
          ],
          preview: { select: { title: 'heading', subtitle: 'description' } },
        }),
      ],
      initialValue: [
        { icon: 'fas fa-shield-alt',     heading: 'ISO & WHO-GMP Certified',    description: 'All products meet international quality standards.' },
        { icon: 'fas fa-flask',          heading: '552+ Product Range',          description: 'Extensive portfolio across 17 therapeutic categories.' },
        { icon: 'fas fa-handshake',      heading: 'Ethical Business Practices',  description: 'Transparent dealings with integrity at the core.' },
        { icon: 'fas fa-heart',          heading: 'Trusted Partnerships',        description: 'Building long-term relationships across India.' },
        { icon: 'fas fa-map-marked-alt', heading: 'Nationwide Distribution',     description: 'Efficient supply chain across all states.' },
      ],
    }),

    // ── ⑤ PCD FRANCHISE SECTION ──────────────────────────────────────────────
    defineField({
      name: 'pcdTitle',
      title: 'PCD Section Title',
      type: 'string',
      group: 'pcd',
      initialValue: 'PCD Pharma Franchise',
    }),
    defineField({
      name: 'pcdDescription',
      title: 'PCD Description',
      type: 'text',
      rows: 3,
      group: 'pcd',
      initialValue: 'Start your own pharmaceutical distribution business with McBrex Lifesciences. Get monopoly rights, promotional support, and access to 552+ WHO-GMP certified products.',
    }),
    defineField({
      name: 'pcdBulletPoints',
      title: 'Bullet Points',
      type: 'array',
      group: 'pcd',
      of: [defineArrayMember({ type: 'string' })],
      initialValue: [
        'Monopoly-based distribution rights',
        'Free promotional inputs (visual aids, MR bags, samples)',
        'Wide product range across 6 divisions',
        'Attractive profit margins',
        'Timely delivery across India',
      ],
    }),
    defineField({
      name: 'pcdButtonLabel',
      title: 'CTA Button Label',
      type: 'string',
      group: 'pcd',
      initialValue: 'Apply for Franchise',
    }),
    defineField({
      name: 'pcdButtonLink',
      title: 'CTA Button Link',
      type: 'string',
      group: 'pcd',
      initialValue: '/landing-page',
    }),

    // ── ⑥ QUALITY & CERTIFICATIONS ───────────────────────────────────────────
    defineField({
      name: 'qualityTitle',
      title: 'Section Title',
      type: 'string',
      group: 'quality',
      initialValue: 'Quality & Certifications',
    }),
    defineField({
      name: 'qualitySubtitle',
      title: 'Section Subtitle',
      type: 'string',
      group: 'quality',
      initialValue: 'Every product meets the highest international standards.',
    }),
    defineField({
      name: 'certifications',
      title: 'Certification Badges',
      type: 'array',
      group: 'quality',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'icon',  title: 'FontAwesome Icon Class', type: 'string' }),
            defineField({ name: 'label', title: 'Badge Label', type: 'string' }),
          ],
          preview: { select: { title: 'label' } },
        }),
      ],
      initialValue: [
        { icon: 'fas fa-certificate',  label: 'ISO 9001:2015' },
        { icon: 'fas fa-globe',        label: 'WHO-GMP' },
        { icon: 'fas fa-check-circle', label: 'GMP Certified' },
      ],
    }),

    // ── ⑦ TESTIMONIALS ───────────────────────────────────────────────────────
    defineField({
      name: 'testimonialsTitle',
      title: 'Section Title',
      type: 'string',
      group: 'testimonials',
      initialValue: 'What Our Partners Say',
    }),
    defineField({
      name: 'testimonialsSubtitle',
      title: 'Section Subtitle',
      type: 'string',
      group: 'testimonials',
      initialValue: 'Trusted by healthcare professionals and distributors across India.',
    }),
    defineField({
      name: 'testimonials',
      title: 'Testimonials',
      type: 'array',
      group: 'testimonials',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'rating',     title: 'Star Rating (1–5)', type: 'number', validation: (r) => r.required().min(1).max(5), initialValue: 5 }),
            defineField({ name: 'text',       title: 'Review Text',       type: 'text',   rows: 3, validation: (r) => r.required() }),
            defineField({ name: 'authorName', title: 'Author Name',       type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'authorRole', title: 'Author Role / Location', type: 'string', description: 'e.g. Pharma Distributor, Punjab' }),
            defineField({ name: 'photo',      title: 'Author Photo',      type: 'image',  options: { hotspot: true } }),
          ],
          preview: {
            select: { title: 'authorName', subtitle: 'authorRole' },
          },
        }),
      ],
    }),

    // ── ⑧ BOTTOM CTA ─────────────────────────────────────────────────────────
    defineField({
      name: 'ctaTitle',
      title: 'CTA Title',
      type: 'string',
      group: 'cta',
      initialValue: 'Partner With McBrex Lifesciences',
    }),
    defineField({
      name: 'ctaDescription',
      title: 'CTA Description',
      type: 'text',
      rows: 2,
      group: 'cta',
      initialValue: 'Get in touch for product enquiries, PCD Pharma Franchise opportunities, and partnership discussions.',
    }),
    defineField({
      name: 'ctaPrimaryButtonLabel',
      title: 'Primary Button Label',
      type: 'string',
      group: 'cta',
      initialValue: 'Contact Us',
    }),
    defineField({
      name: 'ctaPrimaryButtonLink',
      title: 'Primary Button Link',
      type: 'string',
      group: 'cta',
      initialValue: '/contact',
    }),
    defineField({
      name: 'ctaShowWhatsApp',
      title: 'Show WhatsApp Button',
      type: 'boolean',
      group: 'cta',
      initialValue: true,
      description: 'WhatsApp number is pulled from Site Settings.',
    }),

    // ── SEO ───────────────────────────────────────────────────────────────────
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'object',
      group: 'seo',
      options: { collapsible: true, collapsed: false },
      fields: [
        defineField({ name: 'title',       title: 'Meta Title',       type: 'string', validation: (r) => r.max(70)  }),
        defineField({ name: 'description', title: 'Meta Description', type: 'text',   rows: 3, validation: (r) => r.max(200) }),
      ],
    }),
  ],

  preview: {
    select: { title: 'heroTitle' },
    prepare({ title }) {
      return { title: 'Homepage', subtitle: title }
    },
  },
})
