import { Controller, Get, NotFoundException, Param, Query } from '@nestjs/common';
import { ProductsService } from '@org/backend-nest/products';
import { ApiResponse, PaginatedResponse, Product, ProductFilter } from '@org/models';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  getAll(
    @Query('category') category?: string,
    @Query('minPrice') minPrice?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('inStock') inStock?: string,
    @Query('searchTerm') searchTerm?: string,
    @Query('page') page = '1',
    @Query('pageSize') pageSize = '12',
  ): ApiResponse<PaginatedResponse<Product>> {
    const filter: ProductFilter = {};
    if (category) filter.category = category;
    if (minPrice !== undefined) filter.minPrice = Number(minPrice);
    if (maxPrice !== undefined) filter.maxPrice = Number(maxPrice);
    if (inStock !== undefined) filter.inStock = inStock === 'true';
    if (searchTerm) filter.searchTerm = searchTerm;

    return {
      data: this.productsService.getAllProducts(filter, Number(page), Number(pageSize)),
      success: true,
    };
  }

  @Get(':id')
  getOne(@Param('id') id: string): ApiResponse<Product> {
    const product = this.productsService.getProductById(id);
    if (!product) throw new NotFoundException('Product not found');
    return { data: product, success: true };
  }
}