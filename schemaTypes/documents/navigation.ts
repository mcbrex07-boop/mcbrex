import { defineType, defineField, defineArrayMember } from 'sanity'
import { MenuIcon } from '@sanity/icons'

// ── Reusable: a simple nav link ───────────────────────────────────────────────
const navLinkFields = [
  defineField({
    name: 'label',
    title: 'Label',
    type: 'string',
    validation: (r) => r.required(),
  }),
  defineField({
    name: 'href',
    title: 'URL / Path',
    type: 'string',
    description: 'Use relative paths for internal links. e.g. /products, /about. Use full URL for external links.',
    validation: (r) => r.required(),
  }),
  defineField({
    name: 'openInNewTab',
    title: 'Open in new tab',
    type: 'boolean',
    initialValue: false,
  }),
]

export const navigation = defineType({
  name: 'navigation',
  title: 'Navigation',
  type: 'document',
  icon: MenuIcon,
  // Singleton — only one document of this type should exist
  groups: [
    { name: 'topBar',   title: '① Top Bar',        default: true },
    { name: 'mainNav',  title: '② Main Nav Menu' },
    { name: 'enquiry',  title: '③ Enquiry Modal' },
    { name: 'bottomBar', title: '④ Mobile Bottom Bar' },
    { name: 'footer',   title: '⑤ Footer Nav' },
  ],

  fields: [

    // ── ① TOP BAR ─────────────────────────────────────────────────────────────
    defineField({
      name: 'topBarPhone',
      title: 'Phone (Top Bar)',
      type: 'string',
      group: 'topBar',
      initialValue: '+91 8264040991',
      description: 'Shown in the top bar strip. Include country code with + sign.',
    }),
    defineField({
      name: 'topBarEmail',
      title: 'Email (Top Bar)',
      type: 'string',
      group: 'topBar',
      initialValue: 'info@mcbrexlifesciences.com',
    }),
    defineField({
      name: 'topBarExtraLinks',
      title: 'Extra Top Bar Links (optional)',
      type: 'array',
      group: 'topBar',
      description: 'Any additional links/text you want in the top bar.',
      of: [
        defineArrayMember({
          type: 'object',
          fields: navLinkFields,
          preview: { select: { title: 'label', subtitle: 'href' } },
        }),
      ],
    }),

    // ── ② MAIN NAV MENU ───────────────────────────────────────────────────────
    defineField({
      name: 'mainNavItems',
      title: 'Main Navigation Items',
      type: 'array',
      group: 'mainNav',
      description:
        'Top-level nav items. Each can be a simple link OR a dropdown with sub-links. Applies to both desktop nav and the mobile burger menu.',
      of: [
        // ── Simple Link ──────────────────────────────
        defineArrayMember({
          type: 'object',
          name: 'navLink',
          title: 'Simple Link',
          fields: [
            ...navLinkFields,
            defineField({
              name: 'isCta',
              title: 'Style as CTA Button',
              type: 'boolean',
              initialValue: false,
              description: 'Renders as a red "Enquiry" button. Use for the enquiry trigger.',
            }),
            defineField({
              name: 'ctaAction',
              title: 'CTA Action',
              type: 'string',
              hidden: ({ parent }) => !parent?.isCta,
              options: {
                list: [
                  { title: 'Open Enquiry Modal (data-enquiry)', value: 'enquiry-modal' },
                  { title: 'Navigate to href',                  value: 'navigate' },
                ],
                layout: 'radio',
              },
              initialValue: 'enquiry-modal',
            }),
          ],
          preview: {
            select: { title: 'label', subtitle: 'href', isCta: 'isCta' },
            prepare({ title, subtitle, isCta }) {
              return { title: isCta ? `🔴 ${title}` : title, subtitle }
            },
          },
        }),

        // ── Dropdown ─────────────────────────────────
        defineArrayMember({
          type: 'object',
          name: 'navDropdown',
          title: 'Dropdown',
          fields: [
            defineField({
              name: 'label',
              title: 'Dropdown Label',
              type: 'string',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'children',
              title: 'Sub-links',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  fields: navLinkFields,
                  preview: { select: { title: 'label', subtitle: 'href' } },
                }),
              ],
              validation: (r) => r.required().min(1),
            }),
          ],
          preview: {
            select: { title: 'label', children: 'children' },
            prepare({ title, children }) {
              return {
                title: `▾ ${title}`,
                subtitle: `${(children ?? []).length} sub-links`,
              }
            },
          },
        }),
      ],
      // Default nav structure matching the current site exactly
      initialValue: [
        { _type: 'navLink',     label: 'Home',       href: '/' },
        {
          _type: 'navDropdown', label: 'About',
          children: [
            { label: 'Who We Are',          href: '/about' },
            { label: 'Board of Directors',  href: '/board-of-directors' },
            { label: 'Landing Page',        href: '/landing-page' },
            { label: 'Social Responsibility', href: '/social-responsibility' },
            { label: 'Quality',             href: '/quality' },
            { label: 'Why Choose Us',       href: '/why-choose-us' },
          ],
        },
        { _type: 'navLink', label: 'Products',   href: '/products' },
        { _type: 'navLink', label: 'Categories', href: '/categories' },
        { _type: 'navLink', label: 'Molecules',  href: '/molecules' },
        { _type: 'navLink', label: 'Divisions',  href: '/divisions' },
        {
          _type: 'navDropdown', label: 'Blogs',
          children: [
            { label: 'Blog',               href: '/blog' },
            { label: 'State Wise Blog',    href: '/state-wise-blog' },
            { label: 'District Wise Blog', href: '/district-wise-blog' },
          ],
        },
        { _type: 'navLink', label: 'Career',  href: '/career' },
        { _type: 'navLink', label: 'Reviews', href: '/customer-reviews' },
        { _type: 'navLink', label: 'Contact', href: '/contact' },
        { _type: 'navLink', label: 'Enquiry', href: '#', isCta: true, ctaAction: 'enquiry-modal' },
      ],
    }),

    // ── ③ ENQUIRY MODAL ───────────────────────────────────────────────────────
    defineField({
      name: 'enquiryModalTitle',
      title: 'Enquiry Modal Title',
      type: 'string',
      group: 'enquiry',
      initialValue: 'Send Enquiry',
    }),
    defineField({
      name: 'enquiryDivisionOptions',
      title: 'Division Dropdown Options',
      type: 'array',
      group: 'enquiry',
      description: 'Options shown in the Division select inside the enquiry modal.',
      of: [defineArrayMember({ type: 'string' })],
      initialValue: [
        'Mcbrex General',
        'Gynox Gynae',
        'Cardiwin Cardio Diabetic',
        'Criticine Care Critical Injectables',
        'Optibrex General',
        'Curicine General',
      ],
    }),
    defineField({
      name: 'enquirySuccessMessage',
      title: 'Success Message',
      type: 'string',
      group: 'enquiry',
      description: 'Shown after the form is submitted successfully.',
      initialValue: 'Thank you! We will get back to you within 24 hours.',
    }),
    defineField({
      name: 'enquiryRecipientEmail',
      title: 'Enquiry Recipient Email',
      type: 'string',
      group: 'enquiry',
      description: 'Where submitted enquiries are emailed. Keep this private.',
      initialValue: 'info@mcbrexlifesciences.com',
    }),

    // ── ④ MOBILE BOTTOM BAR ───────────────────────────────────────────────────
    defineField({
      name: 'bottomBarItems',
      title: 'Mobile Bottom Bar Buttons',
      type: 'array',
      group: 'bottomBar',
      description: 'The 3 sticky buttons shown on mobile at the bottom of every page.',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'icon',       title: 'FontAwesome Class',  type: 'string', description: 'e.g. fas fa-phone' }),
            defineField({ name: 'label',      title: 'Button Label',       type: 'string' }),
            defineField({ name: 'href',       title: 'Link / Action',      type: 'string', description: 'e.g. tel:+918264040991 or https://wa.me/...' }),
            defineField({ name: 'isEnquiry',  title: 'Opens Enquiry Modal', type: 'boolean', initialValue: false }),
          ],
          preview: { select: { title: 'label', subtitle: 'href' } },
        }),
      ],
      initialValue: [
        { icon: 'fas fa-phone',      label: 'Call Us',      href: 'tel:+918264040991',              isEnquiry: false },
        { icon: 'fab fa-whatsapp',   label: 'WhatsApp',     href: 'https://wa.me/918264040991',     isEnquiry: false },
        { icon: 'fas fa-envelope',   label: 'Send Enquiry', href: '#',                              isEnquiry: true  },
      ],
    }),

    // ── ⑤ FOOTER NAV ─────────────────────────────────────────────────────────
    defineField({
      name: 'footerColumns',
      title: 'Footer Nav Columns',
      type: 'array',
      group: 'footer',
      description: 'Each column has a heading and a list of links.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'footerColumn',
          fields: [
            defineField({ name: 'heading', title: 'Column Heading', type: 'string' }),
            defineField({
              name: 'links',
              title: 'Links',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  fields: navLinkFields,
                  preview: { select: { title: 'label', subtitle: 'href' } },
                }),
              ],
            }),
          ],
          preview: {
            select: { title: 'heading', links: 'links' },
            prepare({ title, links }) {
              return { title, subtitle: `${(links ?? []).length} links` }
            },
          },
        }),
      ],
      initialValue: [
        {
          heading: 'Company',
          links: [
            { label: 'About',           href: '/about' },
            { label: 'Blog',            href: '/blog' },
            { label: 'Products',        href: '/products' },
            { label: 'Categories',      href: '/categories' },
            { label: 'Career',          href: '/career' },
            { label: 'FAQ',             href: '/faq' },
            { label: 'Apply Job',       href: '/apply-job' },
            { label: 'Privacy Policy',  href: '/privacy-policy' },
            { label: 'Terms',           href: '/terms-and-conditions' },
          ],
        },
        {
          heading: 'Our Divisions',
          links: [
            { label: 'Mcbrex Lifesciences',  href: '/divisions/mcbrex-lifesciences' },
            { label: 'Cardiwin Lifecare',    href: '/divisions/cardiwin-lifecare' },
            { label: 'Optibrex Lifesciences', href: '/divisions/optibrex-lifesciences' },
            { label: 'Criticine Care',       href: '/divisions/criticine-care' },
            { label: 'Gynox Remedies',       href: '/divisions/gynox-remedies' },
            { label: 'Curicine Healthcare',  href: '/divisions/curicine-healthcare' },
          ],
        },
      ],
    }),
    defineField({
      name: 'footerCopyrightText',
      title: 'Footer Copyright Text',
      type: 'string',
      group: 'footer',
      initialValue: 'Copyright © 2024 McBrex Lifesciences. All rights reserved.',
    }),
  ],

  preview: {
    prepare() {
      return { title: 'Navigation', subtitle: 'Header · Mobile Menu · Footer · Enquiry Modal' }
    },
  },
})
