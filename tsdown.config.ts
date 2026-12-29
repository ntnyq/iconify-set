import { defineConfig } from 'tsdown'

export default defineConfig({
  clean: true,
  entry: ['src/index.ts'],
  platform: 'neutral',
  dts: {
    generator: 'tsgo',
    tsgo: {
      moduleUrl: import.meta.resolve('@typescript/native-preview'),
    },
  },
})
