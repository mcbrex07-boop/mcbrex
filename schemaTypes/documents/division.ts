import { defineType, defineField } from 'sanity'
import { ComponentIcon } from '@sanity/icons'
import { seoFields } from '../shared/seoFields'

export const division = defineType({
  name: 'division',
  title: 'Division',
  type: 'document',
  icon: ComponentIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Division Name',
      type: 'string',
      description: 'e.g. Mcbrex Lifesciences, Cardiwin Lifecare',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
      description: 'Short description shown under the division name.',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
      description: 'Full division description shown on the division detail page.',
    }),
    defineField({
      name: 'logo',
      title: 'Division Logo / Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'color',
      title: 'Brand Color (hex)',
      type: 'string',
      description: 'e.g. #D92323 — used for division accent color.',
      initialValue: '#D92323',
    }),
    defineField({
      name: 'statsProducts',
      title: 'Total Products Count',
      type: 'number',
    }),
    defineField({
      name: 'statsCategories',
      title: 'Total Categories Count',
      type: 'number',
    }),
    defineField({
      name: 'statsMolecules',
      title: 'Total Molecules Count',
      type: 'number',
    }),
    defineField({
      name: 'statsDosageForms',
      title: 'Total Dosage Forms Count',
      type: 'number',
    }),
    ...seoFields,
  ],
  preview: {
    select: { title: 'name', subtitle: 'tagline', media: 'logo' },
  },
})
