import { defineField } from 'sanity'

export const seoFields = [
  defineField({
    name: 'seo',
    title: 'SEO',
    type: 'object',
    fields: [
      defineField({
        name: 'title',
        title: 'SEO Title',
        type: 'string',
        description: 'Overrides the page title for search engines. 50–60 chars recommended.',
        validation: (rule) => rule.max(70),
      }),
      defineField({
        name: 'description',
        title: 'Meta Description',
        type: 'text',
        rows: 3,
        description: 'Brief description for search engines. 140–160 chars recommended.',
        validation: (rule) => rule.max(200),
      }),
      defineField({
        name: 'noIndex',
        title: 'Hide from search engines',
        type: 'boolean',
        initialValue: false,
      }),
    ],
    options: { collapsible: true, collapsed: true },
  }),
]
