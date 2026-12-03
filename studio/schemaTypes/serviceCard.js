import {defineType, defineField, defineArrayMember} from 'sanity'

// Content for the Marketing Team Service Card page (marketing-service-card repo).
// Design elements (colours, card shapes, layout) stay in the page code;
// everything a marketer would want to reword lives here.

export const serviceCard = defineType({
  name: 'serviceCard',
  title: 'Marketing Service Card',
  type: 'document',
  groups: [
    {name: 'hero', title: 'Hero', default: true},
    {name: 'services', title: 'Services'},
    {name: 'process', title: 'Process'},
    {name: 'slas', title: 'SLAs'},
    {name: 'cta', title: 'Request CTA'},
  ],
  fields: [
    // ── Hero ──────────────────────────────
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'object',
      group: 'hero',
      options: {collapsible: false},
      fields: [
        defineField({name: 'eyebrow', title: 'Small label above the heading', type: 'string'}),
        defineField({name: 'heading', title: 'Heading', type: 'string', validation: (r) => r.required()}),
        defineField({
          name: 'headingEmphasis',
          title: 'Heading — highlighted part',
          description: 'Shown in italic blue after the heading',
          type: 'string',
        }),
        defineField({name: 'intro', title: 'Intro text', type: 'text', rows: 3}),
        defineField({
          name: 'image',
          title: 'Hero image or GIF',
          description:
            'Shown on the right of the hero. Animated GIFs keep moving. Square works best (the current one is 1000 × 1000). ' +
            'Keep files under about 5 MB so the page loads quickly. Leave empty to keep the current animation.',
          type: 'image',
          options: {accept: 'image/gif,image/png,image/jpeg,image/webp'},
          fields: [
            defineField({
              name: 'alt',
              title: 'Description for screen readers',
              type: 'string',
              initialValue: 'Marketing Team',
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'requestFormUrl',
      title: 'Request form link',
      description: 'Used by every "Submit a Request" button on the page',
      type: 'url',
      group: 'hero',
      validation: (r) => r.required().uri({scheme: ['https']}),
    }),
    defineField({
      name: 'stats',
      title: 'Stats strip',
      type: 'array',
      group: 'hero',
      validation: (r) => r.max(3),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'stat',
          fields: [
            defineField({name: 'eyebrow', title: 'Small label', type: 'string'}),
            defineField({name: 'value', title: 'Number', type: 'string'}),
            defineField({name: 'label', title: 'Label', type: 'string'}),
          ],
          preview: {select: {title: 'value', subtitle: 'label'}},
        }),
      ],
    }),

    // ── Services ──────────────────────────
    defineField({
      name: 'services',
      title: 'Service areas',
      description:
        'Drag to reorder. Card shapes and colours follow the position in this list.',
      type: 'array',
      group: 'services',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'service',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string', validation: (r) => r.required()}),
            defineField({name: 'description', title: 'Description', type: 'text', rows: 2}),
            defineField({
              name: 'deliverables',
              title: 'Typical deliverables',
              type: 'array',
              of: [{type: 'string'}],
              options: {layout: 'tags'},
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'description'}},
        }),
      ],
    }),

    // ── Process ───────────────────────────
    defineField({
      name: 'processSteps',
      title: 'How to request work — steps',
      type: 'array',
      group: 'process',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'step',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'description', title: 'Description', type: 'text', rows: 2}),
          ],
          preview: {select: {title: 'title', subtitle: 'description'}},
        }),
      ],
    }),
    defineField({
      name: 'urgentNotice',
      title: 'Business-critical notice',
      type: 'object',
      group: 'process',
      fields: [
        defineField({name: 'label', title: 'Highlighted label', type: 'string'}),
        defineField({
          name: 'text',
          title: 'Text',
          description: 'The contacts below are listed after this text, joined with "or"',
          type: 'text',
          rows: 2,
        }),
        defineField({
          name: 'contacts',
          title: 'Contacts',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              name: 'contact',
              fields: [
                defineField({name: 'name', title: 'Name', type: 'string'}),
                defineField({name: 'email', title: 'Email', type: 'email'}),
              ],
              preview: {select: {title: 'name', subtitle: 'email'}},
            }),
          ],
        }),
        defineField({name: 'textAfter', title: 'Text after the contacts', type: 'string'}),
      ],
    }),

    // ── SLAs ──────────────────────────────
    defineField({
      name: 'slas',
      title: 'Service level agreements',
      description: 'Delivery windows in working days. The chart sorts these automatically.',
      type: 'array',
      group: 'slas',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'sla',
          fields: [
            defineField({name: 'label', title: 'Request type', type: 'string', validation: (r) => r.required()}),
            defineField({name: 'min', title: 'Minimum days', type: 'number', validation: (r) => r.required().min(0)}),
            defineField({
              name: 'max',
              title: 'Maximum days',
              type: 'number',
              validation: (r) =>
                r.required().custom((max, ctx) =>
                  typeof max === 'number' && ctx.parent?.min > max ? 'Must be at least the minimum' : true,
                ),
            }),
          ],
          preview: {
            select: {title: 'label', min: 'min', max: 'max'},
            prepare: ({title, min, max}) => ({
              title,
              subtitle: min === max ? `${min} working days` : `${min}–${max} working days`,
            }),
          },
        }),
      ],
    }),
    defineField({name: 'slaFootnote', title: 'Footnote under the chart', type: 'text', rows: 2, group: 'slas'}),

    // ── CTA ───────────────────────────────
    defineField({
      name: 'cta',
      title: 'Request section',
      type: 'object',
      group: 'cta',
      fields: [
        defineField({name: 'eyebrow', title: 'Small label', type: 'string'}),
        defineField({name: 'heading', title: 'Heading', type: 'string'}),
        defineField({name: 'headingEmphasis', title: 'Heading — highlighted part', type: 'string'}),
        defineField({name: 'body', title: 'Text', type: 'text', rows: 2}),
        defineField({name: 'buttonLabel', title: 'Button label', type: 'string'}),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Marketing Service Card'})},
})
