import {IsString, MinLength} from 'class-validator';

export class CreateComplaintDto {
  @IsString()
  @MinLength(1)
  text: string;

  @IsString()
  emoji: string;
}
