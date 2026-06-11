import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn
} from 'typeorm';

import {ComplaintMessage} from './compliant-message.entity';
import {ComplaintStatus} from '../../types/compliant';

@Entity('complaints')
export class Complaint {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({type: 'text'})
  text: string;

  @Column({type: 'varchar', length: 16, default: '😤'})
  emoji: string;

  @Column({
    type: 'enum',
    enum: ComplaintStatus,
    default: ComplaintStatus.New
  })
  status: ComplaintStatus;

  @Column({type: 'varchar', length: 32})
  createdBy: string;

  @Column({type: 'varchar', length: 64})
  createdByName: string;

  @OneToMany(() => ComplaintMessage, (message) => message.complaint)
  messages: ComplaintMessage[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
