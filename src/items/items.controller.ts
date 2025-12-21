import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { CreateItemDto } from './dto/create-item-dto';
import { ItemsService } from './items.service';
import type { Item } from './interfaces/item.interface';

@Controller('items')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}
  @Get()
  findAll() {
    return this.itemsService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Item | null> {
    return await this.itemsService.findOne(id);
  }

  @Post()
  create(@Body() createItemDto: CreateItemDto): CreateItemDto {
    return this.itemsService.create(createItemDto);
  }
  @Put(':id')
  update(
    @Body() updateItemDto: CreateItemDto,
    @Param('id') id: string,
  ): object {
    return {
      message: `Item with ID #${id} is updated.`,
      body: updateItemDto,
    };
  }

  @Delete(':id')
  delete(@Param('id') id: string): string {
    return `Item with ID #${id} is deleted.`;
  }
}
