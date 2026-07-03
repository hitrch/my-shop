import {
  productsFilterReducer,
  initProductsFilterState,
  ProductsFilterState,
} from './productsFilter.reducer';

describe('productsFilterReducer', () => {
  const base: ProductsFilterState = { filter: { category: 'Electronics' }, page: 3 };

  it('resets page to 1 when search term changes', () => {
    const result = productsFilterReducer(base, {
      type: 'SET_SEARCH_TERM',
      searchTerm: 'lamp',
    });
    expect(result).toEqual({ filter: { category: 'Electronics', searchTerm: 'lamp' }, page: 1 });
  });

  it('resets page to 1 when category changes', () => {
    const result = productsFilterReducer(base, {
      type: 'SET_CATEGORY',
      category: 'Kitchen',
    });
    expect(result).toEqual({ filter: { category: 'Kitchen' }, page: 1 });
  });

  it('resets page to 1 when max price changes', () => {
    const result = productsFilterReducer(base, { type: 'SET_MAX_PRICE', maxPrice: 50 });
    expect(result).toEqual({ filter: { category: 'Electronics', maxPrice: 50 }, page: 1 });
  });

  it('resets page to 1 when in-stock changes', () => {
    const result = productsFilterReducer(base, { type: 'SET_IN_STOCK', inStock: true });
    expect(result).toEqual({ filter: { category: 'Electronics', inStock: true }, page: 1 });
  });

  it('updates page without touching filter', () => {
    const result = productsFilterReducer(base, { type: 'SET_PAGE', page: 5 });
    expect(result).toEqual({ filter: { category: 'Electronics' }, page: 5 });
  });

  it('resets to empty filter and page 1', () => {
    const result = productsFilterReducer(base, { type: 'RESET' });
    expect(result).toEqual({ filter: {}, page: 1 });
  });
});

describe('initProductsFilterState', () => {
  it('parses filter and page from URLSearchParams', () => {
    const params = new URLSearchParams(
      'category=Sports&search=shoe&maxPrice=100&inStock=true&page=2'
    );
    expect(initProductsFilterState(params)).toEqual({
      filter: {
        category: 'Sports',
        searchTerm: 'shoe',
        minPrice: undefined,
        maxPrice: 100,
        inStock: true,
      },
      page: 2,
    });
  });

  it('defaults to empty filter and page 1 with no params', () => {
    expect(initProductsFilterState(new URLSearchParams())).toEqual({
      filter: {
        category: undefined,
        searchTerm: undefined,
        minPrice: undefined,
        maxPrice: undefined,
        inStock: undefined,
      },
      page: 1,
    });
  });
});