<template>
  <footer class="footer">
    <div class="shell footer-inner">
      <div>
        <div class="brand-mark">知行记录</div>
        <p class="small">内容先行，系统渐进。这个站点围绕写作、学习和项目实践持续迭代。</p>
      </div>
      <div class="footer-links">
        <RouterLink to="/archive">归档</RouterLink>
        <RouterLink to="/tags">标签</RouterLink>
        <a href="http://127.0.0.1:3000/api/rss" target="_blank" rel="noreferrer">RSS</a>
        <a href="http://127.0.0.1:3000/api/sitemap" target="_blank" rel="noreferrer">Sitemap</a>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { RouterLink } from "vue-router";
</script>
