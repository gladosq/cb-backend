import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn
} from 'typeorm';

enum UserRole {
  PLAYER = 'player',
  MODERATOR = 'moderator'
}

@Entity()
export class Users {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    nullable: false,
    default: ''
  })
  email: string;

  @Column({
    nullable: false,
    default: ''
  })
  nickname: string;

  @Column({
    nullable: false,
    type: 'enum',
    enum: UserRole,
    default: UserRole.PLAYER
  })
  role: UserRole;

  @Column({
    nullable: false,
    default: ''
  })
  password: string;

  @Column({
    default: false
  })
  public isEmailConfirmed: boolean;

  @CreateDateColumn({
    type: 'timestamp'
  })
  created_at: Date;
}
