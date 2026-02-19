import type { Product, ProductsResponse } from '~/types';
import { API_ENDPOINTS } from '~/constants/api';

export const useProducts = async () => {
  const config = useRuntimeConfig();
  const currentPage = ref(1);
  const allProducts = ref<Product[]>([]);
  const loadingMore = ref(false);
  const hasLoadedMore = ref(false);

  const { data, pending, error } = await useFetch<ProductsResponse>(
    () => `https://${config.public.api}${API_ENDPOINTS.PRODUCTS}?page=${currentPage.value}`,
    {
      onResponse({ response }) {
        const products = response._data?.products;
        if (products) {
          if (currentPage.value === 1) {
            allProducts.value = products;
          } else {
            allProducts.value.push(...products);
          }
        }
      },
    }
  );

  const products = computed(() => {
    if (hasLoadedMore.value) {
      return allProducts.value;
    }
    return data.value?.products ?? [];
  });

  const canLoadMore = computed(() => {
    return data.value && currentPage.value < data.value.totalPages;
  });

  const loadMore = async () => {
    if (!canLoadMore.value || loadingMore.value) return;

    loadingMore.value = true;

    if (!hasLoadedMore.value && data.value?.products) {
      allProducts.value = [...data.value.products];
      hasLoadedMore.value = true;
    }

    currentPage.value++;
    loadingMore.value = false;
  };

  return {
    products,
    data,
    pending,
    error,
    loadingMore,
    canLoadMore,
    loadMore,
  };
};
