<script setup>
import { computed } from "vue";
import { RouterLink } from "vue-router";
import PageHero from "../components/PageHero.vue";
import { useSiteStore } from "../stores/site";
import { formatDate } from "../lib/utils";

const store = useSiteStore();
const groups = computed(() => store.state.archive);
</script>

<template>
  <main class="shell">
    <PageHero eyebrow="Archive" title="时间归档" description="按年份集中浏览内容，适合快速回顾近期输出。" />
    <section v-for="(items, year) in groups" :key="year" class="archive-group">
      <h2>{{ year }}</h2>
      <article v-for="item in items" :key="item.slug" class="content-card">
        <div class="meta-row">
          <span>{{ item.category }}</span>
          <span>{{ formatDate(item.date) }}</span>
        </div>
        <h3><RouterLink :to="`/article/${item.slug}`">{{ item.title }}</RouterLink></h3>
        <p>{{ item.excerpt }}</p>
      </article>
    </section>
  </main>
</template>
