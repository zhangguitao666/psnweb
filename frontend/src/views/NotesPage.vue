<script setup>
import { computed } from "vue";
import PageHero from "../components/PageHero.vue";
import PostCard from "../components/PostCard.vue";
import { useSiteStore } from "../stores/site";

const store = useSiteStore();
const posts = computed(() => store.state.posts.filter((item) => item.type === "note"));
</script>

<template>
  <main class="shell">
    <PageHero eyebrow="Notes" title="学习笔记" description="聚合学习过程中的拆解、布局方案和工程记录，方便持续回顾与引用。" />
    <section class="list">
      <PostCard v-for="post in posts" :key="post.slug" :post="post" />
    </section>
  </main>
</template>
