import {IsIn, IsString} from 'class-validator';

export class LoginDto {
  @IsIn(['ilona', 'nikita'])
  userId: 'ilona' | 'nikita';

  @IsString()
  password: string;
}
