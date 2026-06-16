<script setup>
import { computed } from "vue";
import { RouterLink } from "vue-router";
import { useSiteStore } from "../stores/site";
import PostCard from "../components/PostCard.vue";
import LoadingState from "../components/LoadingState.vue";

const store = useSiteStore();

const featured = computed(() => store.state.posts.filter((item) => item.featured).slice(0, 3));
const latest = computed(() => store.state.posts.slice(0, 4));
const stats = computed(() => ({
  total: store.state.posts.length,
  featured: store.state.posts.filter((item) => item.featured).length,
  notes: store.state.posts.filter((item) => item.type === "note").length,
  projects: store.state.posts.filter((item) => item.type === "project").length
}));
</script>

<template>
  <main v-if="!store.state.loading" class="shell">
    <section class="hero">
      <div class="hero-copy">
        <div class="eyebrow">Personal Publishing System</div>
        <h1>把学习、项目和写作汇成一个长期生长的个人站点。</h1>
        <p class="lead">
          这里用来沉淀学习笔记、项目博客和个人文章。MVP 先把内容展示、归档、搜索与阅读体验做好，再渐进扩展。
        </p>
        <div class="hero-actions">
          <RouterLink class="primary-button" to="/blog">开始阅读</RouterLink>
          <RouterLink class="ghost-button" to="/about">了解站点定位</RouterLink>
        </div>
      </div>
      <aside class="hero-card">
        <div class="eyebrow">Site Snapshot</div>
        <h3 style="margin-top: 12px">内容中枢，而不是功能堆栈。</h3>
        <p class="lead">
          导航以博客、笔记、项目和关于我为主，搜索覆盖标题、正文和标签，内容结构为未来 Markdown 化预留接口。
        </p>
        <div class="stat-stack">
          <div class="stat"><strong>{{ stats.total }}</strong><span class="small">当前内容条目</span></div>
          <div class="stat"><strong>{{ stats.featured }}</strong><span class="small">精选内容</span></div>
          <div class="stat"><strong>{{ stats.notes }}</strong><span class="small">学习笔记</span></div>
          <div class="stat"><strong>{{ stats.projects }}</strong><span class="small">项目记录</span></div>
        </div>
      </aside>
    </section>

    <section class="section">
      <div class="section-head">
        <div>
          <div class="eyebrow">Featured</div>
          <h2>精选内容</h2>
        </div>
        <RouterLink class="ghost-button" to="/tags">查看标签</RouterLink>
      </div>
      <div class="grid three">
        <PostCard v-for="post in featured" :key="post.slug" :post="post" />
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div>
          <div class="eyebrow">Latest</div>
          <h2>最新发布</h2>
        </div>
        <RouterLink class="ghost-button" to="/blog">进入内容列表</RouterLink>
      </div>
      <div class="list">
        <PostCard v-for="post in latest" :key="post.slug" :post="post" />
      </div>
    </section>
  </main>
  <LoadingState v-else />
</template>
