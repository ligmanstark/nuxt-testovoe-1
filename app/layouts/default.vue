<template>
  <div>
    <AppHeader />
    <main class="container">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
<script lang="ts" setup>
  import AppFooter from '~/components/widgets/footer/index.vue';
  import AppHeader from '~/components/widgets/header/index.vue';
</script>

<style lang="scss" scoped>
  main {
    min-height: 100vh;
  }
</style>
