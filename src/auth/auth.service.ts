import {Injectable, UnauthorizedException} from '@nestjs/common';
import {JwtService} from '@nestjs/jwt';

import {LoginDto} from './dto/login.dto';
import {AuthUser, HARDCODED_USERS, UserId} from '../../types/auth';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  login(dto: LoginDto) {
    const user = HARDCODED_USERS[dto.userId];

    if (!user || user.password !== dto.password) {
      throw new UnauthorizedException('Неверный пользователь или пароль');
    }

    const payload = {
      sub: user.id,
      name: user.name
    };

    /* Непротухающий токен */
    const accessToken = this.jwtService.sign(payload);

    return {
      accessToken,
      user: {
        id: user.id,
        name: user.name
      }
    };
  }

  getUserById(id: UserId): AuthUser | null {
    const user = HARDCODED_USERS[id];

    if (!user) {
      return null;
    }

    return {
      id: user.id,
      name: user.name
    };
  }
}
