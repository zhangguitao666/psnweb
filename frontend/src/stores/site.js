import { readonly, reactive } from "vue";
import { getArchive, getPosts, getSite, getTags } from "../lib/api";

const state = reactive({
  loading: true,
  site: null,
  nav: [],
  posts: [],
  archive: {},
  tags: {},
  searchQuery: "",
  searchType: "all",
  initialized: false
});

export function useSiteStore() {
  async function init() {
    if (state.initialized) return;
    state.loading = true;
    const [siteResponse, postsResponse, archiveResponse, tagsResponse] = await Promise.all([
      getSite(),
      getPosts(),
      getArchive(),
      getTags()
    ]);
    state.site = siteResponse.site;
    state.nav = siteResponse.nav;
    state.posts = postsResponse.items;
    state.archive = archiveResponse;
    state.tags = tagsResponse;
    state.loading = false;
    state.initialized = true;
  }

  return {
    state: readonly(state),
    init
  };
}
