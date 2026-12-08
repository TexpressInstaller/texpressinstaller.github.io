<script setup lang="ts">
import NavHeader from "@/components/NavHeader.vue";
import NavFooter from "@/components/NavFooter.vue";
</script>

<template>
  <div class="app">
    <NavHeader />
    <main>
      <RouterView />
    </main>
    <NavFooter />
  </div>
</template>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

main {
  flex: 1;
  display: flex;
  flex-direction: column;
}
</style>
