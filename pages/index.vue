<script setup lang="ts">
const { getProfile, getProjects, getPosts } = useContentApi()

const [profileResult, projectsResult, postsResult] = await Promise.all([
  useAsyncData('profile', getProfile),
  useAsyncData('projects', getProjects),
  useAsyncData('posts', getPosts)
])

useHead({ title: '税嘉 | Vue 前端开发工程师' })

const profile = computed(() => profileResult.data.value?.data)
const projects = computed(() => projectsResult.data.value?.data ?? [])
const posts = computed(() => postsResult.data.value?.data ?? [])
</script>

<template>
  <div class="container resume">
    <div v-if="profileResult.error.value" class="page-state">
      <h1>内容加载失败</h1>
      <p>请稍后刷新页面。</p>
    </div>

    <template v-else-if="profile">
      <HeroScene :profile="profile" />

      <section id="experience" class="section">
        <h2>工作经历</h2>
        <article v-for="item in profile.experience" :key="item.company" class="entry">
          <span class="period">{{ item.period }}</span>
          <div>
            <h3>{{ item.company }}<small>{{ item.role }}</small></h3>
            <ul>
              <li v-for="point in item.points" :key="point">{{ point }}</li>
            </ul>
          </div>
        </article>
      </section>

      <section id="projects" class="section">
        <h2>代表项目</h2>
        <p v-if="projectsResult.error.value">项目加载失败，请刷新重试。</p>
        <ProjectShowcase v-else-if="projects.length" :projects="projects" />
        <p v-else>暂无项目。</p>
      </section>

      <section id="about" class="section">
        <h2>专业技能</h2>
        <SkillMatrix :skills="profile.skills" />
        <div id="fit">
          <FocusExplorer :focus-areas="profile.focusAreas" :timeline="profile.timeline" />
        </div>
      </section>

      <section class="section education">
        <h2>教育经历</h2>
        <div class="entry">
          <span class="period">{{ profile.education.period }}</span>
          <h3>{{ profile.education.school }}<small>{{ profile.education.major }} · {{ profile.education.degree }}</small></h3>
        </div>
      </section>

      <section class="section writing">
        <div class="heading-line">
          <h2>技术笔记</h2>
          <NuxtLink to="/blog">全部文章 →</NuxtLink>
        </div>
        <p v-if="postsResult.error.value">文章加载失败，请刷新重试。</p>
        <BlogPreviewList v-else-if="posts.length" :posts="posts.slice(0, 3)" />
        <p v-else>暂无文章。</p>
      </section>

      <footer>
        <a v-for="item in profile.socials" :key="item.label" :href="item.href">
          {{ item.href.startsWith('mailto:') ? item.href.slice(7) : item.label }}
        </a>
        <a href="https://github.com/shuijia-create/personal-ai-blog">本站源码</a>
      </footer>
    </template>
    <p v-else class="page-state">正在加载简历…</p>
  </div>
</template>
