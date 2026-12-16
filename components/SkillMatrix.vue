<script setup lang="ts">
import type { SkillGroup } from '~/types/content'

defineProps<{ skills: SkillGroup[] }>()
</script>

<template>
  <dl class="skills">
    <div v-for="group in skills" :key="group.name" class="entry">
      <dt>{{ group.name }}</dt>
      <dd>{{ group.items.join('、') }}</dd>
    </div>
  </dl>
</template>
