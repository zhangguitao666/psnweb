<script setup>
import { computed, onMounted, ref, watch } from "vue";
import { RouterLink } from "vue-router";
import { getPost } from "../lib/api";
import { buildToc, renderMarkdown } from "../lib/markdown";
import { formatDate } from "../lib/utils";

const props = defineProps({
  slug: {
    type: String,
    required: true
  }
});

const loading = ref(true);
const post = ref(null);
const prev = ref(null);
const next = ref(null);

const toc = computed(() => (post.value ? buildToc(post.value.body) : []));
const html = computed(() => (post.value ? renderMarkdown(post.value.body) : ""));

async function loadPost() {
  loading.value = true;
  const response = await getPost(props.slug);
  post.value = response.item;
  prev.value = response.prev;
  next.value = response.next;
  document.title = `${response.item.title} | 知行记录`;
  loading.value = false;
}

watch(() => props.slug, loadPost);
onMounted(loadPost);
</script>

<template>
  <main v-if="!loading && post" class="shell">
    <section class="page-hero">
      <div class="eyebrow">{{ post.category }}</div>
    </section>
    <section class="content-shell">
      <article class="article-layout">
        <h1>{{ post.title }}</h1>
        <div class="meta-row">
          <span>{{ formatDate(post.date) }}</span>
          <span>{{ post.readingTime }}</span>
          <span>{{ post.tags.map((tag) => `#${tag}`).join(" / ") }}</span>
        </div>
        <p class="lead">{{ post.excerpt }}</p>
        <div class="prose" v-html="html"></div>
        <nav class="pager">
          <RouterLink v-if="prev" :to="`/article/${prev.slug}`">上一篇<br /><strong>{{ prev.title }}</strong></RouterLink>
          <span v-else></span>
          <RouterLink v-if="next" :to="`/article/${next.slug}`">下一篇<br /><strong>{{ next.title }}</strong></RouterLink>
          <span v-else></span>
        </nav>
      </article>
      <aside class="toc">
        <div class="eyebrow">目录</div>
        <ul>
          <li v-for="item in toc" :key="item.id">
            <a :href="`#${item.id}`">{{ item.text }}</a>
          </li>
        </ul>
      </aside>
    </section>
  </main>
  <main v-else class="shell">
    <div class="empty-state">
      <h3>正在加载文章</h3>
      <p>稍等一下，我正在从后端接口拉取详情内容。</p>
    </div>
  </main>
</template>
