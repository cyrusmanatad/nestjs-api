import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { CreateUserDto } from 'src/users/dto/create-users.dto';
import { compare } from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async register(param: CreateUserDto): Promise<any> {
    const newUser = await this.usersService.create(param);

    if (!newUser) {
      throw new UnauthorizedException('User registration failed');
    }

    const user = await this.usersService.findOne(newUser.username);
    const payload = { sub: user?.id, username: newUser.username };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  async signIn(
    username: string,
    pass: string,
  ): Promise<{ access_token: string }> {
    const user = await this.usersService.findByUsername(username);

    const isPasswordMatched = await compare(pass, user?.password || '');

    if (!user || !isPasswordMatched) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const { password, id, ...result } = user;

    const payload = { sub: id, result };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  async validateUser(username: string, pass: string): Promise<any> {
    const user = await this.usersService.findOne(username);
    if (user && user.password === pass) {
      const { password, ...result } = user;
      return result;
    }
    throw new UnauthorizedException();
  }
}
