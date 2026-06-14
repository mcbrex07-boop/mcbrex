import { defineType, defineField } from 'sanity'
import { EnvelopeIcon } from '@sanity/icons'

const LEAD_STATUSES = [
  { title: '🆕 New',         value: 'new' },
  { title: '👀 Contacted',   value: 'contacted' },
  { title: '💬 In Progress', value: 'in-progress' },
  { title: '✅ Converted',   value: 'converted' },
  { title: '❌ Not Interested', value: 'not-interested' },
]

const LEAD_SOURCES = [
  { title: 'Enquiry Modal (Website)',   value: 'enquiry-modal' },
  { title: 'Contact Page Form',         value: 'contact-form' },
  { title: 'Apply Job Form',            value: 'apply-job' },
  { title: 'Landing Page Form',         value: 'landing-page' },
  { title: 'WhatsApp',                  value: 'whatsapp' },
  { title: 'Phone Call',                value: 'phone' },
  { title: 'Email',                     value: 'email' },
  { title: 'Manual Entry',              value: 'manual' },
]

export const lead = defineType({
  name: 'lead',
  title: 'Lead / Enquiry',
  type: 'document',
  icon: EnvelopeIcon,
  groups: [
    { name: 'contact',  title: 'Contact Info',   default: true },
    { name: 'enquiry',  title: 'Enquiry Details' },
    { name: 'crm',      title: 'CRM / Follow-up' },
  ],

  fields: [

    // ── CONTACT INFO ──────────────────────────────────────────────────────────
    defineField({
      name: 'fullName',
      title: 'Full Name',
      type: 'string',
      group: 'contact',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'email',
      title: 'Email Address',
      type: 'string',
      group: 'contact',
      validation: (r) => r.email(),
    }),
    defineField({
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
      group: 'contact',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'city',
      title: 'City / State',
      type: 'string',
      group: 'contact',
      description: 'Where the lead is based. Useful for territory mapping.',
    }),

    // ── ENQUIRY DETAILS ───────────────────────────────────────────────────────
    defineField({
      name: 'division',
      title: 'Division of Interest',
      type: 'string',
      group: 'enquiry',
      description: 'Which division the lead is enquiring about.',
      options: {
        list: [
          { title: 'Mcbrex General',                 value: 'Mcbrex General' },
          { title: 'Gynox Gynae',                    value: 'Gynox Gynae' },
          { title: 'Cardiwin Cardio Diabetic',       value: 'Cardiwin Cardio Diabetic' },
          { title: 'Criticine Care Critical Injectables', value: 'Criticine Care Critical Injectables' },
          { title: 'Optibrex General',               value: 'Optibrex General' },
          { title: 'Curicine General',               value: 'Curicine General' },
          { title: 'Multiple / Not Sure',            value: 'Multiple' },
        ],
        layout: 'dropdown',
      },
    }),
    defineField({
      name: 'enquiryType',
      title: 'Enquiry Type',
      type: 'string',
      group: 'enquiry',
      options: {
        list: [
          { title: 'PCD Pharma Franchise',  value: 'pcd-franchise' },
          { title: 'Product Enquiry',       value: 'product-enquiry' },
          { title: 'Job Application',       value: 'job-application' },
          { title: 'General Query',         value: 'general' },
          { title: 'Partnership',           value: 'partnership' },
        ],
        layout: 'radio',
      },
      initialValue: 'pcd-franchise',
    }),
    defineField({
      name: 'message',
      title: 'Message',
      type: 'text',
      rows: 4,
      group: 'enquiry',
    }),
    defineField({
      name: 'submittedAt',
      title: 'Submitted At',
      type: 'datetime',
      group: 'enquiry',
      initialValue: () => new Date().toISOString(),
      readOnly: true,
      description: 'Auto-set when the lead comes in. Do not edit.',
    }),
    defineField({
      name: 'source',
      title: 'Lead Source',
      type: 'string',
      group: 'enquiry',
      options: {
        list: LEAD_SOURCES,
        layout: 'dropdown',
      },
      initialValue: 'enquiry-modal',
    }),
    defineField({
      name: 'utmSource',
      title: 'UTM Source',
      type: 'string',
      group: 'enquiry',
      description: 'Auto-captured from URL. e.g. google, facebook.',
      readOnly: true,
    }),
    defineField({
      name: 'utmCampaign',
      title: 'UTM Campaign',
      type: 'string',
      group: 'enquiry',
      readOnly: true,
    }),
    defineField({
      name: 'pageUrl',
      title: 'Page URL (origin)',
      type: 'string',
      group: 'enquiry',
      description: 'The page the lead was on when they submitted the form.',
      readOnly: true,
    }),

    // ── CRM / FOLLOW-UP ───────────────────────────────────────────────────────
    defineField({
      name: 'status',
      title: 'Lead Status',
      type: 'string',
      group: 'crm',
      options: {
        list: LEAD_STATUSES,
        layout: 'radio',
      },
      initialValue: 'new',
    }),
    defineField({
      name: 'assignedTo',
      title: 'Assigned To',
      type: 'string',
      group: 'crm',
      description: 'Sales rep or team member handling this lead.',
    }),
    defineField({
      name: 'followUpDate',
      title: 'Follow-up Date',
      type: 'date',
      group: 'crm',
    }),
    defineField({
      name: 'internalNotes',
      title: 'Internal Notes',
      type: 'text',
      rows: 4,
      group: 'crm',
      description: 'Private notes — not visible to the lead.',
    }),
    defineField({
      name: 'isSpam',
      title: 'Mark as Spam',
      type: 'boolean',
      group: 'crm',
      initialValue: false,
    }),
  ],

  orderings: [
    {
      title: 'Newest First',
      name: 'submittedAtDesc',
      by: [{ field: 'submittedAt', direction: 'desc' }],
    },
    {
      title: 'Status',
      name: 'statusAsc',
      by: [{ field: 'status', direction: 'asc' }],
    },
  ],

  preview: {
    select: {
      title:    'fullName',
      subtitle: 'phone',
      status:   'status',
      division: 'division',
    },
    prepare({ title, subtitle, status, division }) {
      const statusEmoji: Record<string, string> = {
        'new': '🆕', 'contacted': '👀', 'in-progress': '💬',
        'converted': '✅', 'not-interested': '❌',
      }
      return {
        title:    `${statusEmoji[status] ?? '•'} ${title}`,
        subtitle: `${subtitle}${division ? ' · ' + division : ''}`,
      }
    },
  },
})
