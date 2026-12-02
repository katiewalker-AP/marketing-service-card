import {defineCliConfig} from 'sanity/cli'
import {projectId, dataset} from './sanity.project.js'

export default defineCliConfig({
  api: {projectId, dataset},
  // Studio is published at https://<studioHost>.sanity.studio
  studioHost: 'addpeople-content',
  deployment: {autoUpdates: true},
})
