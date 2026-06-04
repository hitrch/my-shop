import { Module } from '@nestjs/common';
import { ProductsService } from '@org/backend-nest/products';
import { ProductsController } from './products.controller';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService],
  exports: [ProductsService],
})
export class ProductsModule {}