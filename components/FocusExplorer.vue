<script setup lang="ts">
import type { FocusArea, TimelineItem } from '~/types/content'

defineProps<{ focusAreas: FocusArea[], timeline: TimelineItem[] }>()
</script>

<template>
  <details>
    <summary>查看技术实践与时间线</summary>
    <div v-for="area in focusAreas" :key="area.id" class="entry">
      <span class="period">{{ area.label }}</span>
      <div>
        <h3>{{ area.title }}</h3>
        <p>{{ area.summary }}</p>
        <ul>
          <li v-for="point in area.proof" :key="point">{{ point }}</li>
        </ul>
      </div>
    </div>
    <div v-for="item in timeline" :key="item.period" class="entry">
      <span class="period">{{ item.period }}</span>
      <div>
        <h3>{{ item.title }}</h3>
        <p>{{ item.description }}</p>
      </div>
    </div>
  </details>
</template>
