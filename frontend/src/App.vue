<script setup>
import { computed, onMounted } from "vue";
import { RouterView } from "vue-router";
import AppHeader from "./components/AppHeader.vue";
import AppFooter from "./components/AppFooter.vue";
import { useTheme } from "./composables/useTheme";
import { useSiteStore } from "./stores/site";

const { toggleTheme } = useTheme();
const store = useSiteStore();

onMounted(() => {
  store.init();
});

const nav = computed(() => store.state.nav);
const siteName = computed(() => store.state.site?.name || "知行记录");
</script>

<template>
  <AppHeader :nav="nav" :site-name="siteName" @toggle-theme="toggleTheme" />
  <RouterView />
  <AppFooter />
</template>
