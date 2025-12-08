import { VueQueryPlugin, QueryClient } from '@tanstack/vue-query'
import { config } from '@vue/test-utils'

config.global.plugins = [[VueQueryPlugin, { queryClient: new QueryClient() }]]
