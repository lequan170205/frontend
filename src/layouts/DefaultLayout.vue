<template>
  <div class="bg-gray-50 min-h-screen flex">
    <div class="flex-1 overflow-hidden">
      <Header />
      <main class="p-8">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
import Header from "../components/Header.vue";
</script>
