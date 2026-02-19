<template>
  <header class="header container">
    <div class="wrapper header__wrapper">
      <NuxtLink to="/">
        <NuxtImg src="images/logo.webp" alt="logo" sizes="24px md:42px" />
      </NuxtLink>
      <nav class="header-list">
        <ul class="header-list__wrapper">
          <li v-for="value of navigation" :key="value.name">
            <component :is="value.tag" class="header-list__link" v-bind="value.attrs">
              <UiText is="p" size="200">{{ value.name }}</UiText>
            </component>
          </li>
        </ul>
      </nav>
      <NuxtImg
        class="header__burger"
        src="images/burger.webp"
        alt="burger"
        width="40"
        height="40"
      />
    </div>
  </header>
</template>
<script lang="ts" setup>
  import UiText from '~/components/shared/UiText/index.vue';
  import { NuxtLink } from '#components';

  const navigation = [
    { name: 'Мужчинам', tag: NuxtLink, attrs: { to: '/#' } },
    { name: 'Женщинам', tag: NuxtLink, attrs: { to: '/#' } },
    { name: 'Каталог', tag: NuxtLink, attrs: { to: '/#' } },
    { name: 'Доставка', tag: NuxtLink, attrs: { to: '/#' } },
    { name: 'Блог', tag: NuxtLink, attrs: { to: '/#' } },
    { name: 'О нас', tag: NuxtLink, attrs: { to: '/#' } },
  ];
</script>

<style lang="scss" scoped>
  .header {
    padding: 19px 0;

    &__wrapper {
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 102px;

      @media (width <= 800px) {
        justify-content: space-between;
        margin-right: 20px;
      }
    }

    &-list {
      flex: 1;
      display: flex;
      padding: 0;
      text-align: center;
      justify-content: center;

      @media (width <= 800px) {
        display: none;
      }

      &__wrapper {
        height: 20px;
        padding: 10px 24px;
        background-color: $accent-color-100;
        display: flex;
        justify-content: center;
        width: fit-content;
        align-items: center;
        gap: 40px;
      }

      &__link {
        color: $primary-color;
        text-decoration: none;
        margin: 0 20px;
      }
    }

    &__burger {
      display: none;

      @media (width <= 800px) {
        display: block;
      }
    }
  }
</style>
