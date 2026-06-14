// studio/structure.ts — Custom Studio Structure for McBrex Lifesciences
// Organises the sidebar into logical sections and locks siteSettings as a singleton.

import { StructureResolver } from 'sanity/structure'
import {
  ComponentIcon,
  TagIcon,
  OlistIcon,
  PackageIcon,
  DocumentTextIcon,
  CogIcon,
} from '@sanity/icons'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('McBrex Content')
    .items([
      // ── Site Settings (singleton) ─────────────────────────
      S.listItem()
        .title('Site Settings')
        .icon(CogIcon)
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings') // fixed ID forces singleton
        ),

      S.divider(),

      // ── Catalogue ─────────────────────────────────────────
      S.listItem()
        .title('Divisions')
        .icon(ComponentIcon)
        .child(S.documentTypeList('division').title('Divisions')),

      S.listItem()
        .title('Categories')
        .icon(TagIcon)
        .child(S.documentTypeList('category').title('Categories')),

      S.listItem()
        .title('Molecules (APIs)')
        .icon(OlistIcon)
        .child(S.documentTypeList('molecule').title('Molecules')),

      S.listItem()
        .title('Products')
        .icon(PackageIcon)
        .child(S.documentTypeList('product').title('Products')),

      S.divider(),

      // ── Blog ──────────────────────────────────────────────
      S.listItem()
        .title('Blog Posts')
        .icon(DocumentTextIcon)
        .child(S.documentTypeList('blogPost').title('Blog Posts')),
    ])
