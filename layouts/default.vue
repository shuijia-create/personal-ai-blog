<script setup lang="ts">
import { Printer } from 'lucide-vue-next'

const route = useRoute()

function printPage() {
  window.print()
}
</script>

<template>
  <div>
    <header class="site-header">
      <div class="container navigation">
        <nav class="site-nav" aria-label="主导航">
          <NuxtLink to="/">简历</NuxtLink>
          <NuxtLink to="/#experience" :aria-current="route.hash === '#experience' ? 'location' : undefined">经历</NuxtLink>
          <NuxtLink to="/#projects" :aria-current="route.hash === '#projects' ? 'location' : undefined">项目</NuxtLink>
          <NuxtLink to="/#about" :aria-current="route.hash === '#about' ? 'location' : undefined">技能</NuxtLink>
          <NuxtLink to="/blog">博客</NuxtLink>
        </nav>
        <button class="print-link" type="button" aria-label="打印或另存为 PDF" @click="printPage">
          <Printer :size="16" /><span>打印</span>
        </button>
      </div>
    </header>
    <main>
      <slot />
    </main>
  </div>
</template>
