// sanity.config.ts — root config for the Sanity Studio
// Place this at your Studio root (e.g. /studio/sanity.config.ts)

import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemaTypes'
import { structure } from './structure'

export default defineConfig({
  name: 'mcbrex-studio',
  title: 'McBrex Lifesciences',

  // ── Fill these in from sanity.io/manage ───────────────────
  projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
  dataset: process.env.SANITY_STUDIO_DATASET ?? 'production',
  // ─────────────────────────────────────────────────────────

  plugins: [
    structureTool({ structure }),
    visionTool(), // GROQ query playground — useful during dev
  ],

  schema: {
    types: schemaTypes,
  },
})
