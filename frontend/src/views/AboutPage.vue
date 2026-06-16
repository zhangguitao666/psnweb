<template>
  <main class="shell">
    <PageHero
      eyebrow="About"
      title="关于这个站点"
      description="这个网站先围绕内容展示与整理展开，服务学习笔记、项目博客和个人文章，不急着加入复杂交互能力。"
    />
    <section class="grid two">
      <article class="card">
        <h3>当前原则</h3>
        <p>先把写作、阅读、搜索、归档这条内容路径做扎实，再考虑评论、订阅或更完整的内容后台。</p>
      </article>
      <article class="card">
        <h3>默认方案</h3>
        <p>内容优先使用 Markdown 维护，搜索先覆盖标题、正文与标签，导航以博客、笔记、项目和关于我为主。</p>
      </article>
      <article class="card">
        <h3>视觉方向</h3>
        <p>参考示例代码的精致卡片与大标题风格，但更偏中文阅读场景，弱化装饰、强化内容层次。</p>
      </article>
      <article class="card">
        <h3>后续演进</h3>
        <p>可以继续接入真正的 Markdown 内容源、静态生成流程、图片管理、草稿机制与更细的 SEO 配置。</p>
      </article>
    </section>
  </main>
</template>

<script setup>
import PageHero from "../components/PageHero.vue";
</script>
