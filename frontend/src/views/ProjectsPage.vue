<script setup>
import { computed } from "vue";
import PageHero from "../components/PageHero.vue";
import PostCard from "../components/PostCard.vue";
import { useSiteStore } from "../stores/site";

const store = useSiteStore();
const posts = computed(() => store.state.posts.filter((item) => item.type === "project"));
</script>

<template>
  <main class="shell">
    <PageHero eyebrow="Projects" title="项目列表" description="把项目从简单陈列升级成结构化叙事，说明背景、方案、交付与复盘。" />
    <section class="list">
      <PostCard v-for="post in posts" :key="post.slug" :post="post" />
    </section>
  </main>
</template>
