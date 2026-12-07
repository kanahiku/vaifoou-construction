import { defineCliConfig } from 'sanity/cli';

import { vaifoouSanityProjectId } from './lib/project';

export default defineCliConfig({
  api: {
    projectId: vaifoouSanityProjectId(process.env.SANITY_STUDIO_PROJECT_ID),
    dataset: process.env.SANITY_STUDIO_DATASET ?? 'production',
  },
  studioHost: process.env.SANITY_STUDIO_HOSTNAME ?? 'vaifoou-construction',
});
