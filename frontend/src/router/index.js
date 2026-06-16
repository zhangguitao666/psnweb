import { createRouter, createWebHistory } from "vue-router";
import HomePage from "../views/HomePage.vue";
import BlogPage from "../views/BlogPage.vue";
import NotesPage from "../views/NotesPage.vue";
import ProjectsPage from "../views/ProjectsPage.vue";
import AboutPage from "../views/AboutPage.vue";
import ArchivePage from "../views/ArchivePage.vue";
import TagsPage from "../views/TagsPage.vue";
import ArticlePage from "../views/ArticlePage.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: HomePage },
    { path: "/blog", component: BlogPage },
    { path: "/notes", component: NotesPage },
    { path: "/projects", component: ProjectsPage },
    { path: "/about", component: AboutPage },
    { path: "/archive", component: ArchivePage },
    { path: "/tags", component: TagsPage },
    { path: "/article/:slug", component: ArticlePage, props: true }
  ],
  scrollBehavior() {
    return { top: 0 };
  }
});

export default router;
