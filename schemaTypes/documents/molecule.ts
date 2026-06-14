import { defineType, defineField, defineArrayMember } from 'sanity'
import { OlistIcon } from '@sanity/icons'
import { seoFields } from '../shared/seoFields'

export const molecule = defineType({
  name: 'molecule',
  title: 'Molecule',
  type: 'document',
  icon: OlistIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Molecule Name',
      type: 'string',
      description: 'e.g. Amlodipine, Azithromycin, Methylcobalamin',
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
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
      description:
        'Brief description of this API — pharmacological class, mechanism, common uses. Shown on the molecule detail page.',
    }),
    defineField({
      name: 'pharmacologicalClass',
      title: 'Pharmacological Class',
      type: 'string',
      description: 'e.g. Calcium Channel Blocker, Macrolide Antibiotic',
    }),
    defineField({
      name: 'mechanismOfAction',
      title: 'Mechanism of Action',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'therapeuticUses',
      title: 'Therapeutic Uses',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      description: 'List the conditions/indications this molecule treats.',
    }),
    // Relationships — resolved at query time via GROQ, not stored here
    // Products containing this molecule are fetched with:
    //   *[_type == "product" && references(^._id)]
    // Categories for this molecule are derived from those products
    defineField({
      name: 'relatedCategories',
      title: 'Related Categories',
      type: 'array',
      description:
        'Therapeutic categories this molecule falls under. Used for internal linking on molecule pages.',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{ type: 'category' }],
        }),
      ],
    }),
    defineField({
      name: 'relatedMolecules',
      title: 'Related Molecules',
      type: 'array',
      description: 'Other molecules in the same pharmacological class. Powers "See Also" links.',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{ type: 'molecule' }],
        }),
      ],
    }),
    ...seoFields,
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'pharmacologicalClass',
    },
  },
})
