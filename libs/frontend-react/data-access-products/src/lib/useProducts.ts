import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { ProductFilter } from '@org/models';
import { getProducts } from './products.service';

export function useProducts(filter?: ProductFilter, page = 1, pageSize = 6) {
  return useQuery({
    queryKey: ['products', filter, page, pageSize],
    queryFn: () => getProducts(filter, page, pageSize),
    placeholderData: keepPreviousData,
  });
}