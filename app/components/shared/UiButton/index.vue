<template>
  <component
    :is="is"
    v-bind="attrs"
    data-ui="ui-button"
    class="button"
    :class="[`button__size--${size}`, `button__color--${variant}`]"
  >
    <slot />
  </component>
</template>

<script lang="ts" setup>
  interface IButton {
    variant: 'primary' | 'secondary';
    size: '200' | '300';
    is: string | Component;
    attrs?: { [key: string]: string };
  }

  const { variant = 'primary', size = '300', is = 'button', attrs = {} } = defineProps<IButton>();
</script>
<style lang="scss" scoped>
  .button {
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;

    &__size--200 {
      padding: 10px 28.5px;
    }

    &__size--300 {
      padding: 10px 24px;
    }

    &__color--primary {
      background-color: $accent-color-200;
      color: $secondary-color;
      border: 1px solid $accent-color-200;
      transition: all 0.3s ease;

      &:hover {
        background-color: transparent;
        color: $accent-color-200;
        border: 1px solid $accent-color-200;
      }
    }

    &__color--secondary {
      background-color: transparent;
      color: $primary-color;
      border: 1px solid $primary-color;
      transition: all 0.3s ease;

      &:hover {
        background-color: $primary-color;
        color: $secondary-color;
        border: 1px solid $primary-color;
      }
    }
  }
</style>
