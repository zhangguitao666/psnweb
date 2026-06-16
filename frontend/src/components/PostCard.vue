<script setup>
import { RouterLink } from "vue-router";
import { formatDate } from "../lib/utils";

defineProps({
  post: {
    type: Object,
    required: true
  }
});
</script>

<template>
  <article class="content-card">
    <div class="meta-row">
      <span>{{ post.category }}</span>
      <span>{{ formatDate(post.date) }}</span>
      <span>{{ post.readingTime }}</span>
    </div>
    <h3>
      <RouterLink :to="`/article/${post.slug}`">{{ post.title }}</RouterLink>
    </h3>
    <p>{{ post.excerpt }}</p>
    <div class="tag-row">
      <span v-for="tag in post.tags" :key="tag" class="tag">#{{ tag }}</span>
    </div>
  </article>
</template>
