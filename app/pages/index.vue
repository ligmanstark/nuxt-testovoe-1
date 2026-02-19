<template>
  <div class="page">
    <section class="wrapper">
      <div class="content">
        <UiText is="h1" size="700">ТЕСТОВОЕ ЗАДАНИЕ</UiText>
        <UiButton :is="NuxtLink" variant="primary" size="200" :attrs="{ to: '/catalog' }">
          <UiText is="span" size="400">В каталог</UiText>
        </UiButton>
      </div>
    </section>
  </div>
</template>
<script lang="ts" setup>
  import UiText from '~/components/shared/UiText/index.vue';
  import UiButton from '~/components/shared/UiButton/index.vue';
  import { NuxtLink } from '#components';

  useHead({
    title: 'Главная страница | Тестовое задание',
    meta: [
      {
        name: 'description',
        content: 'Главная страница тестового задания',
      },
    ],
  });
</script>
<style lang="scss" scoped>
  .page {
    display: flex;
    align-items: center;
    justify-content: start;
    min-height: 100vh;
  }

  .content {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 40px;
  }
</style>
