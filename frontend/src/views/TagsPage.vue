<script setup>
import PageHero from "../components/PageHero.vue";
import PostCard from "../components/PostCard.vue";
import { useSiteStore } from "../stores/site";

const store = useSiteStore();
</script>

<template>
  <main class="shell">
    <PageHero eyebrow="Tags" title="标签页" description="按标签聚合内容，补齐需求里“标签页或分类页”的 MVP 范围。" />
    <section v-for="(items, tag) in store.state.tags" :key="tag" class="section">
      <div class="section-head">
        <h2>#{{ tag }}</h2>
        <span class="small">{{ items.length }} 篇</span>
      </div>
      <div class="list">
        <PostCard v-for="post in items" :key="post.slug" :post="post" />
      </div>
    </section>
  </main>
</template>
