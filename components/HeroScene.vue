<script setup lang="ts">
import { Github, Mail } from 'lucide-vue-next'
import type { Profile } from '~/types/content'

const props = defineProps<{ profile: Profile }>()
const base = useRuntimeConfig().app.baseURL.replace(/\/$/, '')
const email = computed(() => props.profile.socials.find(item => item.href.startsWith('mailto:'))?.href)
const github = computed(() => props.profile.socials.find(item => item.label === 'GitHub')?.href)
</script>

<template>
  <header class="intro">
    <div class="identity">
      <h1>{{ profile.name }}</h1>
      <p>{{ profile.title }} <span>·</span> {{ profile.location }}</p>
    </div>
    <img class="portrait" :src="base + profile.avatar" :alt="profile.name" width="150" height="200" />
    <p class="intro-summary">{{ profile.summary }}</p>
    <div class="contacts">
      <a v-if="email" :href="email"><Mail :size="17" />{{ email.slice(7) }}</a>
      <a v-if="github" :href="github" target="_blank" rel="noreferrer"><Github :size="17" />GitHub</a>
    </div>
  </header>
</template>
