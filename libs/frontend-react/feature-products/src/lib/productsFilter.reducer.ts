import { ProductFilter } from '@org/models';

export interface ProductsFilterState {
  filter: ProductFilter;
  page: number;
}

export type ProductsFilterAction =
  | { type: 'SET_SEARCH_TERM'; searchTerm: string | undefined }
  | { type: 'SET_CATEGORY'; category: string | undefined }
  | { type: 'SET_MAX_PRICE'; maxPrice: number | undefined }
  | { type: 'SET_IN_STOCK'; inStock: boolean | undefined }
  | { type: 'SET_PAGE'; page: number }
  | { type: 'RESET' };

export function productsFilterReducer(
  state: ProductsFilterState,
  action: ProductsFilterAction
): ProductsFilterState {
  switch (action.type) {
    case 'SET_SEARCH_TERM':
      return { filter: { ...state.filter, searchTerm: action.searchTerm }, page: 1 };
    case 'SET_CATEGORY':
      return { filter: { ...state.filter, category: action.category }, page: 1 };
    case 'SET_MAX_PRICE':
      return { filter: { ...state.filter, maxPrice: action.maxPrice }, page: 1 };
    case 'SET_IN_STOCK':
      return { filter: { ...state.filter, inStock: action.inStock }, page: 1 };
    case 'SET_PAGE':
      return { ...state, page: action.page };
    case 'RESET':
      return { filter: {}, page: 1 };
    default:
      return state;
  }
}

export function initProductsFilterState(
  searchParams: URLSearchParams
): ProductsFilterState {
  return {
    filter: {
      category: searchParams.get('category') ?? undefined,
      searchTerm: searchParams.get('search') ?? undefined,
      minPrice: searchParams.get('minPrice')
        ? Number(searchParams.get('minPrice'))
        : undefined,
      maxPrice: searchParams.get('maxPrice')
        ? Number(searchParams.get('maxPrice'))
        : undefined,
      inStock: searchParams.get('inStock') === 'true' ? true : undefined,
    },
    page: Number(searchParams.get('page') ?? 1),
  };
}