# McBrex Lifesciences — Sanity Schema Architecture

## Decision: Keep the existing codebase

The existing Next.js project is worth keeping. The parts that stay unchanged:
- `public/css/main.css` and `public/js/main.js` — design preserved exactly
- `app/layout.tsx` — fonts, CSS, FA icons
- All static pages: about, contact, career, faq, quality, board-of-directors, etc.
- `next.config.js`, `tsconfig.json`, `package.json` (with Sanity deps added)

The parts that get deleted and replaced:
- `app/products/[every-product]/page.tsx` → replaced by `app/products/[slug]/page.tsx`
- `app/molecules/[every-molecule]/page.tsx` → replaced by `app/molecules/[slug]/page.tsx`
- `app/divisions/[every-division]/page.tsx` → replaced by `app/divisions/[slug]/page.tsx`
- `app/categories/[every-category]/page.tsx` → replaced by `app/categories/[slug]/page.tsx`
- `app/blog-detail/page.tsx` → replaced by `app/blog/[slug]/page.tsx`

---

## Schema Architecture

### Document Types

```
siteSettings (singleton)
    │
    ├── division (6 divisions)
    │       └── logo: image
    │
    ├── category (17+ categories)
    │
    ├── molecule (450 APIs)
    │       ├── relatedCategories: reference[] → category
    │       └── relatedMolecules: reference[] → molecule
    │
    ├── product (585 products)
    │       ├── division: reference → division
    │       ├── category: reference → category
    │       ├── molecules: reference[] → molecule  ← KEY RELATIONSHIP
    │       └── image: image
    │
    └── blogPost (unlimited)
            ├── relatedProducts: reference[] → product
            ├── relatedMolecules: reference[] → molecule
            └── relatedCategory: reference → category
```

### Internal Linking Map

```
Product Page
  ├── → molecule pages (via molecules[] array)
  ├── → category page (via category reference)
  ├── → division page (via division reference)
  ├── → related products (GROQ: same category, excluding self)
  ├── → more from division (GROQ: same division, different category)
  └── → related blogs (GROQ: blogs referencing this product)

Molecule Page
  ├── → product pages (GROQ: *[references(molecule._id)])
  ├── → category pages (GROQ: via products)
  ├── → division pages (GROQ: via products)
  ├── → related molecules (curated by editor)
  └── → related blogs (GROQ: blogs referencing this molecule)

Blog Post Page
  ├── → products (curated relatedProducts[] + auto via relatedCategory)
  ├── → molecule pages (curated relatedMolecules[])
  ├── → category page (relatedCategory reference)
  └── → more blog posts (GROQ: same blogCategory)

Category Page
  ├── → all products in category (GROQ)
  └── → molecules used in those products (GROQ)

Division Page
  ├── → featured products (isFeatured == true)
  └── → all products grouped by category (GROQ)
```

---

## File Structure to Create in Next.js

```
app/
├── products/
│   ├── page.tsx              ← all products listing (paginated)
│   └── [slug]/
│       └── page.tsx          ← dynamic product detail
├── molecules/
│   ├── page.tsx              ← all molecules listing
│   └── [slug]/
│       └── page.tsx          ← dynamic molecule detail
├── categories/
│   ├── page.tsx              ← all categories
│   └── [slug]/
│       └── page.tsx          ← dynamic category detail
├── divisions/
│   ├── page.tsx              ← all divisions
│   └── [slug]/
│       └── page.tsx          ← dynamic division detail
└── blog/
    ├── page.tsx              ← blog listing
    └── [slug]/
        └── page.tsx          ← dynamic blog post detail

lib/
├── sanity.ts                 ← Sanity client + defineLive setup
└── queries.ts                ← All GROQ queries (see queries.ts file)
```

---

## Environment Variables Needed

```env
# .env.local (Next.js)
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=your_read_token

# .env (Studio)
SANITY_STUDIO_PROJECT_ID=your_project_id
SANITY_STUDIO_DATASET=production
```

---

## Packages to Install

```bash
# In Next.js project
npm install next-sanity @sanity/image-url

# In Sanity Studio
npm install @sanity/icons @sanity/vision
```

---

## Migration Order (After Frontend Works)

1. Divisions (6 documents — manual is fine)
2. Categories (17 documents — manual or script)
3. Molecules (450 documents — migration script)
4. Products (585 documents — migration script, after molecules exist)
5. Blog posts (variable — migration script)

---

## GROQ Internal Linking Strategy

All "related" content is computed at query time via GROQ — not stored as references
on each document (which would be unmaintainable at 585+ products). The only curated
references are:

- `product.molecules[]` — which molecules are IN this product (factual, required)
- `blogPost.relatedProducts[]` — editor picks products for a blog post
- `blogPost.relatedMolecules[]` — editor picks molecules mentioned in a blog post
- `blogPost.relatedCategory` — editor picks the primary category for a blog post
- `molecule.relatedMolecules[]` — editor picks similar molecules
- `molecule.relatedCategories[]` — editor picks categories for a molecule

Everything else — "related products in same category", "products containing molecule X",
"blogs about this product" — is derived automatically by GROQ at fetch time.
