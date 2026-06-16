import { onMounted, ref, watch } from "vue";

const theme = ref(localStorage.getItem("theme") || "light");

export function useTheme() {
  onMounted(() => {
    document.body.classList.toggle("dark", theme.value === "dark");
  });

  watch(
    theme,
    (value) => {
      document.body.classList.toggle("dark", value === "dark");
      localStorage.setItem("theme", value);
    },
    { immediate: true }
  );

  function toggleTheme() {
    theme.value = theme.value === "dark" ? "light" : "dark";
  }

  return {
    theme,
    toggleTheme
  };
}
