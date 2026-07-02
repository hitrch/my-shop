import { useQuery } from '@tanstack/react-query';
import { getPriceRange } from './products.service';

export function usePriceRange() {
  return useQuery({
    queryKey: ['priceRange'],
    queryFn: getPriceRange,
  });
}