import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ItemsEntity } from './item.entity';
import type { Item } from './interfaces/item.interface';
import { CreateItemDto } from './dto/create-item-dto';

@Injectable()
export class ItemsService {
  constructor(
    @InjectRepository(ItemsEntity)
    private itemsRepository: Repository<Item>,
  ) {}

  async findAll(): Promise<Item[]> {
    return await this.itemsRepository.find();
  }

  async findOne(id: string): Promise<Item | null> {
    return await this.itemsRepository.findOneBy({ id });
  }

  create(createItemDto: CreateItemDto): CreateItemDto {
    this.itemsRepository.create(createItemDto);
    return createItemDto;
  }

  // async remove(id: number): Promise<Item> {
  //   return await this.itemsRepository.delete(id);
  // }

  // findOne(id: number): Promise<Item | null> {
  //   return this.itemsRepository.findOne({ id });
  // }
}
