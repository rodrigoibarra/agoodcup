import antfu from '@antfu/eslint-config'
import prettier from 'eslint-config-prettier'

// Prettier does all the formatting, so every formatting rule is off here
export default function agc(options = {}, ...configs) {
  return antfu(
    {
      typescript: true,
      // These rules move every version into the catalog and edit pnpm-workspace.yaml
      pnpm: false,
      ...options,
      stylistic: false,
    },
    ...configs,
  ).append(prettier)
}
