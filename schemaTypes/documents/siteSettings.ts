import { defineType, defineField, defineArrayMember } from 'sanity'
import { CogIcon } from '@sanity/icons'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: CogIcon,
  // Singleton — only one document of this type should exist
  fields: [
    defineField({
      name: 'siteName',
      title: 'Site Name',
      type: 'string',
      initialValue: 'McBrex Lifesciences',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
      initialValue: '552+ WHO-GMP certified pharmaceutical products since 2018',
    }),
    defineField({
      name: 'logo',
      title: 'Site Logo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
      initialValue: '+91 8264040991',
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      initialValue: 'info@mcbrexlifesciences.com',
    }),
    defineField({
      name: 'whatsapp',
      title: 'WhatsApp Number',
      type: 'string',
      description: 'Number with country code, no spaces. e.g. 918264040991',
      initialValue: '918264040991',
    }),
    defineField({
      name: 'address',
      title: 'Address',
      type: 'text',
      rows: 3,
      initialValue: '351, 2nd Floor, Industrial Area, Phase-2, Panchkula-134113',
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social Media Links',
      type: 'object',
      fields: [
        defineField({ name: 'facebook', title: 'Facebook URL', type: 'url' }),
        defineField({ name: 'instagram', title: 'Instagram URL', type: 'url' }),
        defineField({ name: 'twitter', title: 'Twitter / X URL', type: 'url' }),
        defineField({ name: 'youtube', title: 'YouTube URL', type: 'url' }),
        defineField({ name: 'linkedin', title: 'LinkedIn URL', type: 'url' }),
      ],
    }),
    defineField({
      name: 'defaultSeo',
      title: 'Default SEO',
      type: 'object',
      fields: [
        defineField({
          name: 'title',
          title: 'Default Meta Title',
          type: 'string',
          initialValue: 'McBrex Lifesciences',
        }),
        defineField({
          name: 'description',
          title: 'Default Meta Description',
          type: 'text',
          rows: 3,
          initialValue:
            'McBrex Lifesciences - 552+ WHO-GMP certified pharmaceutical products. ISO 9001:2015 certified since 2018.',
        }),
      ],
    }),
    defineField({
      name: 'enquiryFormDivisions',
      title: 'Enquiry Form Division Options',
      type: 'array',
      description: 'List of divisions shown in the enquiry modal dropdown.',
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
  ],
  preview: {
    select: { title: 'siteName', media: 'logo' },
  },
})
