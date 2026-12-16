declare const process: {
  env: Record<string, string | undefined>
}

const blogRoutes = [
  '/blog/wechat-sidebar-practice',
  '/blog/nuxt-admin-auth-rbac',
  '/blog/enterprise-frontend-practice',
  '/blog/electron-client-notes',
  '/blog/dify-rag-notes',
]

export default defineNuxtConfig({
  compatibilityDate: '2026-06-12',
  devtools: { enabled: true },
  buildDir: process.env.NUXT_BUILD_DIR || '.nuxt',
  css: ['~/assets/styles/main.css'],
  modules: [],
  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
    head: {
      title: '税嘉 | Vue 前端开发工程师',
      meta: [
        {
          name: 'description',
          content: '税嘉，5 年以上前端开发经验。代表项目涵盖微信原生小程序、uni-app、企业微信侧边栏、Vue 企业后台和 Electron 客户端。'
        }
      ]
    }
  },
  typescript: {
    strict: true,
    typeCheck: true
  },
  nitro: {
    output: {
      dir: process.env.NITRO_OUTPUT_DIR || '.output'
    },
    prerender: {
      crawlLinks: true,
      routes: blogRoutes
    }
  }
})
