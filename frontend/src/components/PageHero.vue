<script setup>
defineProps({
  eyebrow: String,
  title: String,
  description: String
});
</script>

<template>
  <section class="page-hero">
    <div class="eyebrow">{{ eyebrow }}</div>
    <h1>{{ title }}</h1>
    <p>{{ description }}</p>
  </section>
</template>
