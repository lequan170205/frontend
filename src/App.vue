<template>
  <component :is="layoutComponent">
    <router-view v-slot="{ Component }">
      <component :is="Component" />
    </router-view>
    <Toast />
  </component>
</template>

<script setup>
import Toast from "@/components/Toast.vue";
import DefaultLayout from "@/layouts/DefaultLayout.vue";
import EmptyLayout from "@/layouts/EmptyLayout.vue";
import { computed } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();

const layoutComponent = computed(() => {
  switch (route.meta.layout) {
    case "empty":
      return EmptyLayout;
    case "default":
    default:
      return DefaultLayout;
  }
});
</script>
