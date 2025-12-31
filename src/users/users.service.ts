import { Injectable } from '@nestjs/common';
import type { User } from './interfaces/users.interface';
import { InjectRepository } from '@nestjs/typeorm';
import { UsersEntity } from './entities/users.entity';
import { CreateUserDto } from './dto/create-users.dto';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UsersEntity)
    private usersRepository: Repository<User>,
  ) {}

  async create(param: CreateUserDto) {
    const user = this.usersRepository.create(param);

    return await this.usersRepository.save(user);
  }

  async findOne(username: string): Promise<User | null> {
    return await this.usersRepository.findOneBy({ username });
  }

  async findAll(): Promise<User[]> {
    return await this.usersRepository.find();
  }

  async findByUsername(username: string): Promise<User | null> {
    return await this.usersRepository.findOne({
      where: { username },
    });
  }
}
