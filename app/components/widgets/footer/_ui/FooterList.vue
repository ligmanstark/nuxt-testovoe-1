<template>
  <ul class="footer-list">
    <li class="footer-list__title">
      <UiText is="p" size="200">{{ title }}</UiText>
    </li>
    <li v-for="item of items" :key="item.name" class="footer-list__item">
      <component :is="item.tag" v-bind="item.attrs" class="footer-list__link">
        <UiText is="span" size="200">{{ item.name }}</UiText>
      </component>
    </li>
  </ul>
</template>

<script lang="ts" setup>
  import UiText from '~/components/shared/UiText/index.vue';

  const { title, items } = defineProps<{
    title: string;
    items: { name: string; tag: string | Component; attrs: { [key: string]: string } }[];
  }>();
</script>

<style lang="scss" scoped>
  .footer-list {
    padding: 0;
    margin: 0;
    list-style: none;

    &__title {
      list-style: none;
      margin-bottom: 16px;
      color: $accent-color-300;
      font-weight: 600;
    }

    &__item {
      list-style: none;
      margin-bottom: 14px;
    }

    &__link {
      color: $secondary-color;
      text-decoration: none;
      transition: color 0.3s ease;

      &:hover {
        color: $accent-color-100;
      }
    }
  }
</style>
