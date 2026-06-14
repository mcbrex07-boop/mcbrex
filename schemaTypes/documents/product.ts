import { defineType, defineField, defineArrayMember } from 'sanity'
import { PackageIcon } from '@sanity/icons'
import { seoFields } from '../shared/seoFields'

// Dosage form options derived from the existing product catalog
const DOSAGE_FORMS = [
  { title: 'Tablet', value: 'tablet' },
  { title: 'Capsule', value: 'capsule' },
  { title: 'Softgel', value: 'softgel' },
  { title: 'Syrup', value: 'syrup' },
  { title: 'Suspension', value: 'suspension' },
  { title: 'Dry Syrup', value: 'dry-syrup' },
  { title: 'Injectable', value: 'injectable' },
  { title: 'Infusion', value: 'infusion' },
  { title: 'Drops', value: 'drops' },
  { title: 'Eye Drops', value: 'eye-drops' },
  { title: 'Ear Drops', value: 'ear-drops' },
  { title: 'Nasal Spray', value: 'nasal-spray' },
  { title: 'Inhaler', value: 'inhaler' },
  { title: 'Cream / Ointment', value: 'cream' },
  { title: 'Lotion', value: 'lotion' },
  { title: 'Gel', value: 'gel' },
  { title: 'Powder / Dusting Powder', value: 'powder' },
  { title: 'Sachet', value: 'sachet' },
  { title: 'Toothpaste', value: 'toothpaste' },
  { title: 'Tetra Pack', value: 'tetra-pack' },
  { title: 'Soap', value: 'soap' },
]

export const product = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  icon: PackageIcon,
  groups: [
    { name: 'basic', title: 'Basic Info', default: true },
    { name: 'composition', title: 'Composition & Molecules' },
    { name: 'commercial', title: 'Commercial Details' },
    { name: 'relationships', title: 'Relationships' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    // ── Basic Info ─────────────────────────────────────────────
    defineField({
      name: 'name',
      title: 'Product Name',
      type: 'string',
      description: 'e.g. AMLOBREX 5 TAB — typically uppercase brand name.',
      group: 'basic',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'basic',
      options: { source: 'name', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'dosageForm',
      title: 'Dosage Form',
      type: 'string',
      group: 'basic',
      options: {
        list: DOSAGE_FORMS,
        layout: 'dropdown',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'division',
      title: 'Division',
      type: 'reference',
      group: 'basic',
      to: [{ type: 'division' }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      group: 'basic',
      to: [{ type: 'category' }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Product Image',
      type: 'image',
      group: 'basic',
      options: { hotspot: true },
      description: 'Leave blank to show the default pills icon.',
    }),

    // ── Composition ────────────────────────────────────────────
    defineField({
      name: 'compositionText',
      title: 'Composition (display string)',
      type: 'string',
      group: 'composition',
      description:
        'Full composition as shown to users. e.g. "Amlodipine 5mg + Telmisartan 40mg". This drives the subtitle on product cards.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'molecules',
      title: 'Active Molecules',
      type: 'array',
      group: 'composition',
      description:
        'Link each molecule in this product. Powers the "Products containing X" section on molecule pages and internal linking.',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{ type: 'molecule' }],
        }),
      ],
    }),

    // ── Commercial ────────────────────────────────────────────
    defineField({
      name: 'packing',
      title: 'Packing',
      type: 'string',
      group: 'commercial',
      description: 'e.g. 10x10 Alu Alu, 100ml, 10x1x10 Blister',
    }),
    defineField({
      name: 'mrp',
      title: 'MRP (₹)',
      type: 'number',
      group: 'commercial',
      description: 'Maximum Retail Price in INR, inclusive of taxes.',
    }),
    defineField({
      name: 'isFeatured',
      title: 'Featured Product',
      type: 'boolean',
      group: 'commercial',
      initialValue: false,
      description: 'Show in featured sections on division and home pages.',
    }),
    defineField({
      name: 'isActive',
      title: 'Active / Available',
      type: 'boolean',
      group: 'commercial',
      initialValue: true,
      description: 'Uncheck to hide this product from all listings without deleting it.',
    }),

    // ── Additional Info (optional long-form) ───────────────────
    defineField({
      name: 'indications',
      title: 'Indications',
      type: 'text',
      group: 'composition',
      rows: 3,
      description: 'Clinical indications / conditions treated.',
    }),
    defineField({
      name: 'sideEffects',
      title: 'Side Effects',
      type: 'text',
      group: 'composition',
      rows: 3,
    }),
    defineField({
      name: 'storage',
      title: 'Storage Instructions',
      type: 'string',
      group: 'composition',
      description: 'e.g. Store below 25°C away from light and moisture.',
    }),

    // ── SEO ────────────────────────────────────────────────────
    ...seoFields.map((f) => ({ ...f, group: 'seo' })),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'compositionText',
      media: 'image',
      divisionName: 'division.name',
      dosageForm: 'dosageForm',
    },
    prepare({ title, subtitle, media, divisionName, dosageForm }) {
      return {
        title,
        subtitle: `${divisionName ?? '—'} · ${dosageForm ?? '—'} · ${subtitle ?? ''}`,
        media,
      }
    },
  },
})
