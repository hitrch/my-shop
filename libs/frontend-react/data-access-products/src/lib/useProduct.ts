import { useQuery } from '@tanstack/react-query';
import { getProductById } from './products.service';

export function useProduct(id: string) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => getProductById(id),
    enabled: !!id,
  });
}