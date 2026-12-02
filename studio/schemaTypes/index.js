import {serviceCard} from './serviceCard.js'
import {accessGuide} from './accessGuide.js'

export const schemaTypes = [serviceCard, accessGuide]

// One fixed document per page. The id must match `documentId` in that page's index.html.
export const singletons = [
  {id: 'serviceCard', type: 'serviceCard', title: 'Marketing Service Card'},
  {id: 'accessGuideUK', type: 'accessGuide', title: 'Access guide (UK)'},
  {id: 'accessGuideUS', type: 'accessGuide', title: 'Access guide (US)'},
]
