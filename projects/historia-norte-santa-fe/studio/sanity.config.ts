import { defineConfig } from 'sanity'
import { schemaTypes } from './schemas'
import structurePlugin from './structure'

export default defineConfig({
  name: 'historia-norte-santafe',
  title: 'Historia del Norte de Santa Fe',
  projectId: '06aqvaal',
  dataset: 'production',
  basePath: '/studio',
  plugins: [structurePlugin()],
  schema: {
    types: schemaTypes,
  },
})
