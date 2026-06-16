<script setup>
import { computed, ref } from "vue";
import PageHero from "../components/PageHero.vue";
import PostCard from "../components/PostCard.vue";
import { useSiteStore } from "../stores/site";

const store = useSiteStore();
const keyword = ref("");
const type = ref("all");

const quickKeywords = ["前端", "Markdown", "搜索", "项目"];

const filteredPosts = computed(() =>
  store.state.posts.filter((item) => {
    const hitType = type.value === "all" || item.type === type.value;
    const target = [item.title, item.excerpt, item.tags.join(" "), item.body].join(" ").toLowerCase();
    const hitKeyword = !keyword.value || target.includes(keyword.value.toLowerCase());
    return hitType && hitKeyword;
  })
);
</script>

<template>
  <main class="shell">
    <PageHero
      eyebrow="Search & Browse"
      title="文章列表与基础搜索"
      description="这里先覆盖标题、摘要、正文和标签搜索，同时支持按内容类型快速筛选，满足 MVP 的检索需求。"
    />

    <section class="search-panel">
      <div class="filter-row">
        <input v-model="keyword" type="search" placeholder="搜索标题、摘要、标签或正文..." />
        <select v-model="type">
          <option value="all">全部内容</option>
          <option value="blog">博客</option>
          <option value="note">笔记</option>
          <option value="project">项目</option>
        </select>
      </div>
      <div class="search-tags" style="margin-top: 16px">
        <button v-for="item in quickKeywords" :key="item" class="search-tag" @click="keyword = item">
          {{ item }}
        </button>
      </div>
    </section>

    <section v-if="filteredPosts.length" class="list">
      <PostCard v-for="post in filteredPosts" :key="post.slug" :post="post" />
    </section>
    <section v-else class="empty-state">
      <h3>没有找到匹配内容</h3>
      <p>可以换个关键词，或切换到其他内容类型继续找。</p>
    </section>
  </main>
</template>
