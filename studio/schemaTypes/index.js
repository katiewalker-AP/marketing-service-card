import {serviceCard} from './serviceCard.js'

export const schemaTypes = [serviceCard]

// One fixed document per page. Add the ecom sites here as they're connected.
export const singletons = [
  {id: 'serviceCard', type: 'serviceCard', title: 'Marketing Service Card'},
]
