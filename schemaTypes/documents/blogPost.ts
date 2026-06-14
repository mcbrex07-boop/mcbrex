import { defineType, defineField, defineArrayMember } from 'sanity'
import { DocumentTextIcon } from '@sanity/icons'
import { seoFields } from '../shared/seoFields'

const BLOG_CATEGORIES = [
  { title: 'General Health', value: 'general-health' },
  { title: 'Cardiology', value: 'cardiology' },
  { title: 'Gynaecology', value: 'gynaecology' },
  { title: 'Neurology / Psychiatry', value: 'neurology-psychiatry' },
  { title: 'Gastroenterology', value: 'gastroenterology' },
  { title: 'Dermatology', value: 'dermatology' },
  { title: 'Orthopedics', value: 'orthopedics' },
  { title: 'Antibiotic / Infection', value: 'antibiotic-infection' },
  { title: 'Diabetology', value: 'diabetology' },
  { title: 'Ophthalmology', value: 'ophthalmology' },
  { title: 'Hepatology', value: 'hepatology' },
  { title: 'Ayurvedic', value: 'ayurvedic' },
  { title: 'PCD Pharma Franchise', value: 'pcd-pharma-franchise' },
  { title: 'Company News', value: 'company-news' },
]

export const blogPost = defineType({
  name: 'blogPost',
  title: 'Blog Post',
  type: 'document',
  icon: DocumentTextIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'meta', title: 'Meta & Categorisation' },
    { name: 'linking', title: 'Internal Linking' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    // ── Content ───────────────────────────────────────────────
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'content',
      options: { source: 'title', maxLength: 120 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'Short summary shown on the blog listing card.',
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      group: 'content',
      options: { hotspot: true },
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      group: 'content',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'H2', value: 'h2' },
            { title: 'H3', value: 'h3' },
            { title: 'H4', value: 'h4' },
            { title: 'Quote', value: 'blockquote' },
          ],
          marks: {
            decorators: [
              { title: 'Bold', value: 'strong' },
              { title: 'Italic', value: 'em' },
              { title: 'Underline', value: 'underline' },
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'URL',
                fields: [
                  defineField({ name: 'href', type: 'url', title: 'URL' }),
                  defineField({
                    name: 'blank',
                    type: 'boolean',
                    title: 'Open in new tab',
                    initialValue: false,
                  }),
                ],
              },
            ],
          },
        }),
        defineArrayMember({ type: 'image', options: { hotspot: true } }),
      ],
    }),

    // ── Meta & Categorisation ─────────────────────────────────
    defineField({
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
      group: 'meta',
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: 'author',
      title: 'Author Name',
      type: 'string',
      group: 'meta',
      initialValue: 'McBrex Lifesciences',
    }),
    defineField({
      name: 'blogCategory',
      title: 'Blog Category',
      type: 'string',
      group: 'meta',
      options: { list: BLOG_CATEGORIES, layout: 'dropdown' },
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      group: 'meta',
      of: [defineArrayMember({ type: 'string' })],
      options: { layout: 'tags' },
    }),
    // Geography targeting — used for state/district-wise blog
    defineField({
      name: 'targetState',
      title: 'Target State',
      type: 'string',
      group: 'meta',
      description: 'If this post is for a specific Indian state (for state-wise blog).',
    }),
    defineField({
      name: 'targetDistrict',
      title: 'Target District',
      type: 'string',
      group: 'meta',
      description: 'If this post is for a specific district (for district-wise blog).',
    }),

    // ── Internal Linking ──────────────────────────────────────
    defineField({
      name: 'relatedProducts',
      title: 'Related Products',
      type: 'array',
      group: 'linking',
      description:
        'Products to feature at the bottom of this blog post. Drives "Related Products" section for internal linking.',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{ type: 'product' }],
        }),
      ],
    }),
    defineField({
      name: 'relatedMolecules',
      title: 'Related Molecules',
      type: 'array',
      group: 'linking',
      description: 'Molecules mentioned in this post — links back to molecule pages.',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{ type: 'molecule' }],
        }),
      ],
    }),
    defineField({
      name: 'relatedCategory',
      title: 'Related Therapeutic Category',
      type: 'reference',
      group: 'linking',
      to: [{ type: 'category' }],
      description: 'Primary category this post is about. Used to auto-suggest related products.',
    }),

    // ── SEO ───────────────────────────────────────────────────
    ...seoFields.map((f) => ({ ...f, group: 'seo' })),
  ],
  orderings: [
    {
      title: 'Published Date (Newest First)',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'publishedAt',
      media: 'coverImage',
    },
    prepare({ title, subtitle, media }) {
      return {
        title,
        subtitle: subtitle ? new Date(subtitle).toLocaleDateString('en-IN') : 'No date',
        media,
      }
    },
  },
})
