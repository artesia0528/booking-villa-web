// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  {
    ignores: ['server/db/schema/auth.ts']
  },
  {
    files: ['app/components/ui/*.vue'],
    rules: {
      'vue/multi-word-component-names': 'off'
    }
  }
)
