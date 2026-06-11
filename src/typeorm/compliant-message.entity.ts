import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn
} from 'typeorm';
import {Complaint} from './compliant.entity';

@Entity('complaint_messages')
export class ComplaintMessage {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Complaint, (complaint) => complaint.messages, {
    onDelete: 'CASCADE'
  })
  complaint: Complaint;

  @Column({type: 'uuid'})
  complaintId: string;

  @Column({type: 'varchar', length: 32})
  authorId: string;

  @Column({type: 'varchar', length: 64})
  authorName: string;

  @Column({type: 'text'})
  text: string;

  @CreateDateColumn()
  createdAt: Date;
}
