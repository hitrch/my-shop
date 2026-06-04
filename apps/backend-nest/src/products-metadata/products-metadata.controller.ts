import { Controller, Get } from '@nestjs/common';
import { ProductsService } from '@org/backend-nest/products';
import { ApiResponse } from '@org/models';

@Controller('products-metadata')
export class ProductsMetadataController {
  constructor(private readonly productsService: ProductsService) {}

  @Get('categories')
  getCategories(): ApiResponse<string[]> {
    return { data: this.productsService.getCategories(), success: true };
  }

  @Get('price-range')
  getPriceRange(): ApiResponse<{ min: number; max: number }> {
    return { data: this.productsService.getPriceRange(), success: true };
  }
}