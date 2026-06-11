export type UserId = 'ilona' | 'nikita';

export interface AuthUser {
  id: UserId;
  name: string;
}

export interface JwtPayload {
  sub: UserId;
  name: string;
}

export const HARDCODED_USERS: Record<
  UserId,
  {
    id: UserId;
    name: string;
    password: string;
  }
> = {
  ilona: {
    id: 'ilona',
    name: 'Илона',
    password: process.env.ILONA_PASSWORD ?? 'ilona100r'
  },
  nikita: {
    id: 'nikita',
    name: 'Никита',
    password: process.env.NIKITA_PASSWORD ?? 'nikita100r'
  }
};
