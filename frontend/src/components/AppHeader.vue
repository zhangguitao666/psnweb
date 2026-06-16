<script setup>
import { computed } from "vue";
import { RouterLink, useRoute } from "vue-router";

const props = defineProps({
  nav: {
    type: Array,
    default: () => []
  },
  siteName: {
    type: String,
    default: "知行记录"
  }
});

const emit = defineEmits(["toggle-theme"]);
const route = useRoute();

const currentPath = computed(() => route.path);
</script>

<template>
  <header class="site-header">
    <div class="shell header-inner">
      <RouterLink class="brand" to="/">
        <span class="brand-mark">{{ siteName }}</span>
        <span class="brand-note">学习笔记 / 项目博客 / 个人文章</span>
      </RouterLink>
      <nav class="nav" aria-label="主导航">
        <RouterLink
          v-for="item in nav"
          :key="item.href"
          :to="item.href"
          :class="{ active: currentPath === item.href }"
        >
          {{ item.label }}
        </RouterLink>
      </nav>
      <button class="theme-toggle" type="button" @click="emit('toggle-theme')">切换主题</button>
    </div>
  </header>
</template>
