import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ItemsService } from './items.service';
import { ItemsController } from './items.controller';
import { ItemsEntity } from './item.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ItemsEntity])],
  exports: [TypeOrmModule],
  providers: [ItemsService],
  controllers: [ItemsController],
})
export class ItemsModule {}
