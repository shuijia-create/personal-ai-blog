<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next'
import type { Project } from '~/types/content'

const props = defineProps<{
  projects: Project[]
}>()

const allCategory = '全部'
const activeCategory = ref(allCategory)
const expandedProjectId = ref<string | null>(null)

const categories = computed(() => [
  allCategory,
  ...Array.from(new Set(props.projects.map((project) => project.category)))
])

const filteredProjects = computed(() => {
  if (activeCategory.value === allCategory) {
    return props.projects
  }

  return props.projects.filter((project) => project.category === activeCategory.value)
})

function selectCategory(category: string) {
  activeCategory.value = category
  expandedProjectId.value = null
}

function toggleProject(projectId: string) {
  expandedProjectId.value = expandedProjectId.value === projectId ? null : projectId
}
</script>

<template>
  <div class="project-showcase">
    <div class="project-filter" role="group" aria-label="项目分类">
      <button
        v-for="category in categories"
        :key="category"
        type="button"
        :class="{ active: category === activeCategory }"
        :aria-pressed="category === activeCategory"
        @click="selectCategory(category)"
      >
        {{ category }}
      </button>
    </div>

    <div class="project-list">
      <article v-for="project in filteredProjects" :key="project.id" class="project-card entry">
        <div class="period">
          <span>{{ project.year }}</span>
          <span>{{ project.role }}</span>
        </div>
        <div>
          <h3>{{ project.name }}<small v-if="project.status === '个人项目'">{{ project.status }}</small></h3>
          <p class="stack">{{ project.stack.join(' · ') }}</p>
          <ul>
            <li v-for="item in project.impact" :key="item">{{ item }}</li>
          </ul>
          <div class="project-actions">
            <button
              type="button"
              :aria-expanded="expandedProjectId === project.id"
              :aria-label="project.name + '实现细节'"
              @click="toggleProject(project.id)"
            >
              {{ expandedProjectId === project.id ? '收起细节' : '实现细节' }}
              <ChevronDown :size="16" />
            </button>
            <a v-if="project.sourceUrl" :href="project.sourceUrl" target="_blank" rel="noreferrer">查看源码 ↗</a>
          </div>
          <div v-if="expandedProjectId === project.id" class="project-detail">
            <p>{{ project.summary }}</p>
            <p v-for="item in project.detail" :key="item">{{ item }}</p>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>
