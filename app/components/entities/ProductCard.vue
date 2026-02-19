<template>
  <li class="card">
    <div class="card__image-wrapper">
      <img
        :src="`/images/${getImageFilename(product.image)}`"
        :alt="product.name"
        class="card__img"
      />
      <button class="card__favorite">
        <NuxtImg src="/images/favorite.svg" alt="favorite" width="20" height="18" />
      </button>
    </div>

    <div class="card__info">
      <div class="card__price-info">
        <UiText is="p" size="500" class="card__price">
          {{ formatPrice(product.price) }}
        </UiText>
        <div class="card__size-hint-wrapper">
          <UiText is="span" size="300" class="card__size-hint">
            {{ formatPrice(product.price / 2) }} × 2
          </UiText>
        </div>
      </div>

      <UiText is="h3" size="400" class="card__title">{{ product.name }} </UiText>
    </div>
  </li>
</template>

<script lang="ts" setup>
  import UiText from '~/components/shared/UiText/index.vue';
  import { getImageFilename, formatPrice } from '~/utils';
  import type { Product } from '~/types';

  interface Props {
    product: Product;
  }

  defineProps<Props>();
</script>

<style lang="scss" scoped>
  .card {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background: transparent;
    transition: all 0.2s ease;
    cursor: pointer;
  }

  .card__image-wrapper {
    position: relative;
    width: 100%;
    aspect-ratio: 1 / 1;
    overflow: hidden;
    background-color: #f5f5f5;
  }

  .card__size-hint-wrapper {
    background-color: $primary-color;
    padding: 4px;
  }

  .card__img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;

    &--empty {
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #e0e0e0;
      color: #999;
    }
  }

  .card__favorite {
    position: absolute;
    top: 12px;
    right: 12px;
    width: 40px;
    height: 40px;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;
    background-color: transparent;

    &:hover {
      transform: scale(1.1);
      box-shadow: 0 4px 12px rgb(0 0 0 / 15%);
    }

    svg {
      width: 20px;
      height: 20px;
    }
  }

  .card__info {
    margin-top: 32px;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  .card__price-info {
    display: flex;
    align-items: baseline;
    gap: 10px;

    @media (width <= 360px) {
      flex-direction: column;
    }
  }

  .card__price {
    margin: 0;
    color: $primary-color;
  }

  .card__size-hint {
    color: $secondary-color;
    font-size: 12px;
  }

  .card__title {
    margin: 0;
    line-height: 1.4;
    color: #333;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
</style>
