<template>
  <footer class="footer">
    <div class="container">
      <ul class="footer__list wrapper">
        <li v-for="value of navigation" :key="value.title" class="footer__item">
          <FooterList :title="value.title" :items="value.items" />
        </li>
      </ul>
    </div>
  </footer>
</template>

<script lang="ts" setup>
  import FooterList from './_ui/FooterList.vue';
  import { navigation } from './_data/navigation.data';
</script>
<style lang="scss" scoped>
  .footer {
    background-color: $primary-color;

    &__list {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
      padding: 100px 0;

      @media (width <= 360px) {
        grid-template-columns: repeat(1, 1fr);
        padding: 60px 0;
      }

      @media (width >= 361px) and (width <= 768px) {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    &__item {
      list-style: none;
    }
  }
</style>
