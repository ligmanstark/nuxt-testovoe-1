<template>
  <component
    :is="is"
    data-ui="ui-text"
    :size="size"
    :class="{
      'text-700 golos-text-500 ': size === '700',
      'text-500 golos-text-500 ': size === '600',
      'text-600 golos-text-500 ': size === '500',
      'text-100 golos-text-400 ': size === '400',
      'text-300 golos-text-500 ': size === '300',
      'text-200 golos-text-400 ': size === '200',
    }"
  >
    <slot />
  </component>
</template>

<script lang="ts" setup>
  const { is = 'span', size = '300' } = defineProps<{
    is: string;
    size: '200' | '300' | '400' | '500' | '600' | '700';
  }>();
</script>

<style lang="scss" scoped>
  [data-ui='ui-text'] {
    &.text-100 {
      font-size: $text-size-100;
      line-height: $leading-300;
    }

    &.text-200 {
      font-size: $text-size-200;
      line-height: $leading-300;
    }

    &.text-300 {
      font-size: $text-size-200;
      line-height: $leading-100;
    }

    &.text-400 {
      font-size: $text-size-300;
      line-height: $leading-300;
    }

    &.text-500 {
      font-size: $text-size-400;
      line-height: $leading-100;
    }

    &.text-600 {
      font-size: $text-size-400;
      line-height: $leading-300;
    }

    &.text-700 {
      font-size: $text-size-500;
      line-height: $leading-200;
    }

    &.text-800 {
      font-size: $text-size-600;
      line-height: $leading-200;
    }

    &.text-900 {
      font-size: $text-size-700;
      line-height: $leading-200;
    }

    @media (width >= 1024px) {
      &.text-700 {
        font-size: $text-size-700;
      }

      &.text-500 {
        font-size: $text-size-600;
      }

      &.text-100 {
        font-size: $text-size-300;
      }
    }
  }
</style>
