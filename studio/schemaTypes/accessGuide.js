import {defineType, defineField, defineArrayMember} from 'sanity'

// Content for the client onboarding page "Providing access to your accounts".
// Used by two documents: the UK guide (add-people-ecom-access) and the US guide
// (add-people-ecom-us-access). Logos, images and layout stay in the page code.

// Rich text with bold and links (web, email or phone)
const richText = (opts = {}) =>
  defineArrayMember({
    type: 'block',
    styles: [{title: 'Normal', value: 'normal'}],
    lists: opts.lists || [],
    marks: {
      decorators: [{title: 'Bold', value: 'strong'}],
      annotations: [
        {
          name: 'link',
          type: 'object',
          title: 'Link',
          fields: [
            defineField({
              name: 'href',
              title: 'URL',
              type: 'url',
              description: 'https://…, mailto:name@example.com or tel:+441234567890',
              validation: (r) => r.required().uri({scheme: ['https', 'http', 'mailto', 'tel']}),
            }),
          ],
        },
      ],
    },
  })

const bullets = [{title: 'Bullet', value: 'bullet'}]
const numbered = [{title: 'Numbered', value: 'number'}]

const titleText = (name, title) =>
  defineArrayMember({
    type: 'object',
    name,
    title,
    fields: [
      defineField({name: 'title', title: 'Title', type: 'string', validation: (r) => r.required()}),
      defineField({name: 'text', title: 'Text', type: 'text', rows: 3}),
    ],
    preview: {select: {title: 'title', subtitle: 'text'}},
  })

const howStep = defineArrayMember({
  type: 'object',
  name: 'howStep',
  title: 'Instruction',
  fields: [
    defineField({name: 'title', title: 'Heading (optional)', type: 'string'}),
    defineField({name: 'body', title: 'Text', type: 'array', of: [richText({lists: bullets})]}),
    defineField({
      name: 'figure',
      title: 'Screenshot (optional)',
      type: 'object',
      fields: [
        defineField({
          name: 'image',
          title: 'Image',
          type: 'image',
          description: 'Leave empty to keep the screenshot that is already on the page',
        }),
        defineField({name: 'fallbackSrc', type: 'string', hidden: true}),
        defineField({name: 'alt', title: 'Description for screen readers', type: 'string'}),
        defineField({name: 'caption', title: 'Caption', type: 'string'}),
      ],
    }),
    defineField({
      name: 'options',
      title: 'Option cards (optional)',
      description: 'Shown side by side, labelled Option 1, Option 2…',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'option',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'body', title: 'Text', type: 'array', of: [richText({lists: numbered})]}),
          ],
          preview: {select: {title: 'title'}},
        }),
      ],
    }),
    defineField({name: 'footnote', title: 'Note underneath (optional)', type: 'string'}),
  ],
  preview: {
    select: {title: 'title', body: 'body'},
    prepare: ({title, body}) => ({
      title:
        title ||
        (body || [])
          .flatMap((b) => b.children || [])
          .map((c) => c.text)
          .join('')
          .slice(0, 80) ||
        'Instruction',
    }),
  },
})

const stepFields = [
  defineField({name: 'name', title: 'Step name', type: 'string', validation: (r) => r.required()}),
  defineField({name: 'summary', title: 'One-line summary', type: 'string'}),
  defineField({
    name: 'why',
    title: '"Why we need it" text',
    type: 'array',
    of: [richText({lists: bullets})],
  }),
  defineField({name: 'callout', title: 'Highlighted box', type: 'array', of: [richText()]}),
]

export const accessGuide = defineType({
  name: 'accessGuide',
  title: 'Account access guide',
  type: 'document',
  groups: [
    {name: 'intro', title: 'Intro', default: true},
    {name: 'steps', title: 'Steps 1–4'},
    {name: 'website', title: 'Step 5: Website'},
    {name: 'help', title: 'Help & contact'},
  ],
  fields: [
    defineField({name: 'internalTitle', title: 'Guide', type: 'string', readOnly: true, group: 'intro'}),

    // ── Intro ─────────────────────────────
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'object',
      group: 'intro',
      fields: [
        defineField({name: 'eyebrow', title: 'Small label', type: 'string'}),
        defineField({name: 'heading', title: 'Heading', type: 'string'}),
        defineField({name: 'intro', title: 'Intro text', type: 'text', rows: 3}),
      ],
    }),
    defineField({
      name: 'whySection',
      title: '"Why do we need access?" section',
      type: 'object',
      group: 'intro',
      fields: [
        defineField({name: 'heading', title: 'Heading', type: 'string'}),
        defineField({name: 'intro', title: 'Intro text', type: 'text', rows: 4}),
        defineField({name: 'benefits', title: 'Benefits', type: 'array', of: [titleText('benefit', 'Benefit')]}),
        defineField({name: 'noteLabel', title: 'Yellow note — label', type: 'string'}),
        defineField({name: 'noteText', title: 'Yellow note — text', type: 'text', rows: 3}),
      ],
    }),
    defineField({
      name: 'beforeYouStart',
      title: '"Before you start" section',
      type: 'object',
      group: 'intro',
      fields: [
        defineField({name: 'heading', title: 'Heading', type: 'string'}),
        defineField({name: 'intro', title: 'Intro text', type: 'string'}),
        defineField({
          name: 'cards',
          title: 'Cards',
          description: 'Icons follow the order: thumbs up, padlock, person',
          type: 'array',
          of: [titleText('card', 'Card')],
          validation: (r) => r.max(3),
        }),
      ],
    }),

    // ── Steps ─────────────────────────────
    defineField({
      name: 'stepsSection',
      title: 'Steps section',
      type: 'object',
      group: 'steps',
      fields: [
        defineField({name: 'heading', title: 'Heading', type: 'string'}),
        defineField({name: 'intro', title: 'Intro text', type: 'text', rows: 2}),
      ],
    }),
    defineField({
      name: 'steps',
      title: 'Steps 1–4',
      description:
        'Google Ads, Google Analytics, Google Tag Manager, Google Merchant Center — logos follow this order.',
      type: 'array',
      group: 'steps',
      validation: (r) => r.length(4),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'accessStep',
          fields: [
            ...stepFields,
            defineField({name: 'howSteps', title: '"How to give access" instructions', type: 'array', of: [howStep]}),
          ],
          preview: {select: {title: 'name', subtitle: 'summary'}},
        }),
      ],
    }),

    // ── Website step ──────────────────────
    defineField({
      name: 'websiteStep',
      title: 'Step 5: Website or CMS',
      type: 'object',
      group: 'website',
      fields: [
        ...stepFields,
        defineField({name: 'points', title: 'Bullet points', type: 'array', of: [richText({lists: bullets})]}),
        defineField({
          name: 'platforms',
          title: 'Platforms',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              name: 'platform',
              fields: [
                defineField({name: 'name', title: 'Platform', type: 'string', validation: (r) => r.required()}),
                defineField({name: 'intro', title: 'Intro', type: 'string'}),
                defineField({name: 'steps', title: 'Steps', type: 'array', of: [{type: 'string'}]}),
              ],
              preview: {select: {title: 'name', subtitle: 'intro'}},
            }),
          ],
        }),
        defineField({
          name: 'otherPlatforms',
          title: '"Other platforms" panel',
          type: 'object',
          fields: [
            defineField({name: 'buttonLabel', title: 'Tab label', type: 'string'}),
            defineField({name: 'heading', title: 'Heading', type: 'string'}),
            defineField({name: 'text', title: 'Text', type: 'text', rows: 3}),
            defineField({name: 'tags', title: 'Tags', type: 'array', of: [{type: 'string'}], options: {layout: 'tags'}}),
            defineField({name: 'ctaLabel', title: 'Button label', type: 'string'}),
          ],
        }),
      ],
    }),

    // ── Help ──────────────────────────────
    defineField({
      name: 'contact',
      title: 'Support contact',
      description: 'Used in the header, the "Other platforms" button and the help section',
      type: 'object',
      group: 'help',
      fields: [
        defineField({name: 'email', title: 'Support email', type: 'email', validation: (r) => r.required()}),
        defineField({name: 'phoneLabel', title: 'Phone number as shown', type: 'string'}),
        defineField({
          name: 'phoneNumber',
          title: 'Phone number for dialling',
          description: 'International format, e.g. +17867675469',
          type: 'string',
          validation: (r) => r.regex(/^\+[0-9]{6,15}$/, {name: 'international number'}),
        }),
      ],
    }),
    defineField({name: 'headerTag', title: 'Header label', type: 'string', group: 'help'}),
    defineField({
      name: 'help',
      title: '"Need a hand?" section',
      type: 'object',
      group: 'help',
      fields: [
        defineField({name: 'heading', title: 'Heading', type: 'string'}),
        defineField({name: 'body', title: 'Text', type: 'array', of: [richText()]}),
        defineField({name: 'emailButtonLabel', title: 'Email button label', type: 'string'}),
        defineField({
          name: 'callButtonLabel',
          title: 'Call button label',
          description: 'Only shown if a phone number is set',
          type: 'string',
        }),
      ],
    }),
    defineField({name: 'footerTagline', title: 'Footer tagline', type: 'string', group: 'help'}),
  ],
  preview: {select: {title: 'internalTitle'}},
})
