import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {schemaTypes, singletons} from './schemaTypes/index.js'
import {projectId, dataset} from './sanity.project.js'

const singletonIds = new Set(singletons.map((s) => s.id))

export default defineConfig({
  name: 'default',
  title: 'Add People Content',
  projectId,
  dataset,

  plugins: [
    structureTool({
      // Each page is a single document, so editors open it directly
      // instead of seeing a list they could add duplicates to.
      structure: (S) =>
        S.list()
          .title('Content')
          .items(
            singletons.map((s) =>
              S.listItem()
                .title(s.title)
                .id(s.id)
                .child(S.document().schemaType(s.type).documentId(s.id).title(s.title)),
            ),
          ),
    }),
  ],

  schema: {
    types: schemaTypes,
    // Hide singleton types from the global "Create new" menu
    templates: (templates) => templates.filter(({schemaType}) => !singletonIds.has(schemaType)),
  },

  document: {
    // Singletons can't be duplicated or deleted
    actions: (input, context) =>
      singletonIds.has(context.documentId)
        ? input.filter(({action}) => ['publish', 'discardChanges', 'restore'].includes(action))
        : input,
  },
})
