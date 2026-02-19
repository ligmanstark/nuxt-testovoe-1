<template>
  <div class="page wrapper">
    <section class="content">
      <UiText is="h1" class="content__title" size="600">КАТАЛОГ</UiText>

      <div v-if="pending && products.length === 0" class="loading">
        <UiText is="p" size="300">Загрузка товаров...</UiText>
      </div>

      <div v-else-if="error" class="error">
        <UiText is="p" size="300">Ошибка при загрузке товаров</UiText>
      </div>

      <ul v-else-if="products.length !== 0" class="products-grid">
        <ProductCard v-for="product of products" :key="product.id" :product="product" />
      </ul>

      <div v-else class="empty">
        <UiText is="p" size="300">Товаров не найдено</UiText>
      </div>

      <div v-if="data" class="pagination-section">
        <UiButton
          is="button"
          v-if="canLoadMore && !loadingMore"
          :disabled="loadingMore"
          variant="secondary"
          size="200"
          class="load-more-btn"
          @click="loadMore"
        >
          <UiText is="span" size="400"> Показать еще </UiText>
        </UiButton>

        <UiText is="span" v-if="loadingMore" size="400"> Загрузка... </UiText>

        <div v-if="error" class="error">
          <UiText is="p" size="300">Произошла ошибка, попробуйте позже</UiText>
          <UiButton
            is="button"
            v-if="canLoadMore && !loadingMore"
            :disabled="loadingMore"
            variant="secondary"
            size="200"
            class="load-more-btn"
            @click="loadMore"
          >
            <UiText is="span" size="400"> Повторить </UiText>
          </UiButton>
        </div>
      </div>
    </section>
  </div>
</template>

<script lang="ts" setup>
  import UiText from '~/components/shared/UiText/index.vue';
  import UiButton from '~/components/shared/UiButton/index.vue';
  import ProductCard from '~/components/entities/ProductCard.vue';

  const { products, data, pending, error, loadingMore, canLoadMore, loadMore } =
    await useProducts();

  useHead({
    title: 'Каталог | Тестовое задание',
    meta: [
      {
        name: 'description',
        content: 'Каталог товаров тестового задания',
      },
    ],
  });
</script>

<style lang="scss" scoped>
  .page {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    min-height: 100vh;
  }

  .content__title {
    margin-top: 100px;
    margin-bottom: 110px;
    text-align: center;

    @media (width <= 360px) {
      margin-top: 20px;
      margin-bottom: 40px;
    }
  }

  .products-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 40px;
    width: 100%;
    max-width: 1200px;
    margin-bottom: 40px;

    @media (width <= 360px) {
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
    }

    @media (width >= 361px) and (width <= 1300px) {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  .loading,
  .error,
  .empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    text-align: center;
    padding: 40px 20px;
  }

  .pagination-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 100px;
    margin-top: 110px;

    @media (width <= 360px) {
      margin: 40px 0;
    }
  }

  .pagination-info {
    text-align: center;
  }

  .load-more-btn {
    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }
</style>
