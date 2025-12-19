import createCache from '@emotion/cache'
import rtlPlugin from 'stylis-plugin-rtl'
import { prefixer } from 'stylis'

// Create RTL cache for emotion + MUI
export default function createRtlCache() {
  return createCache({
    key: 'mui-rtl',
    stylisPlugins: [rtlPlugin, prefixer],
  })
}
