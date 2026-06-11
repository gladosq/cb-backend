import {
  ForbiddenException,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {In, Repository} from 'typeorm';

import {ChangeComplaintStatusDto} from './dto/change-complaint-status.dto';
import {CreateComplaintDto} from './dto/create-complaint.dto';
import {CreateMessageDto} from './dto/create-message.dto';
import {Complaint, ComplaintMessage} from '../typeorm';
import {ComplaintStatus} from '../../types/compliant';
import {AuthUser} from '../../types/auth';

type ComplaintFilter = 'all' | 'active' | 'discuss' | 'resolved';

@Injectable()
export class ComplaintsService {
  constructor(
    @InjectRepository(Complaint)
    private readonly complaintsRepository: Repository<Complaint>,

    @InjectRepository(ComplaintMessage)
    private readonly messagesRepository: Repository<ComplaintMessage>
  ) {}

  async findAll(filter: ComplaintFilter = 'all') {
    const where =
      filter === 'active'
        ? {status: In([ComplaintStatus.New, ComplaintStatus.Working])}
        : filter === 'discuss'
        ? {status: ComplaintStatus.Discuss}
        : filter === 'resolved'
        ? {status: ComplaintStatus.Resolved}
        : {};

    return this.complaintsRepository.find({
      where,
      relations: {
        messages: true
      },
      order: {
        createdAt: 'DESC',
        messages: {
          createdAt: 'ASC'
        }
      }
    });
  }

  async create(dto: CreateComplaintDto, user: AuthUser) {
    const complaint = this.complaintsRepository.create({
      text: dto.text,
      emoji: dto.emoji,
      status: ComplaintStatus.New,
      createdBy: user.id,
      createdByName: user.name
    });

    return this.complaintsRepository.save(complaint);
  }

  async changeStatus(id: string, dto: ChangeComplaintStatusDto) {
    const complaint = await this.getComplaintOrFail(id);

    complaint.status = dto.status;

    await this.complaintsRepository.save(complaint);

    return this.getComplaintOrFail(id);
  }

  async addMessage(id: string, dto: CreateMessageDto, user: AuthUser) {
    const complaint = await this.getComplaintOrFail(id);

    const message = this.messagesRepository.create({
      complaint,
      complaintId: complaint.id,
      text: dto.text,
      authorId: user.id,
      authorName: user.name
    });

    await this.messagesRepository.save(message);

    return this.getComplaintOrFail(id);
  }

  async resolve(id: string) {
    const complaint = await this.getComplaintOrFail(id);

    complaint.status = ComplaintStatus.Resolved;

    await this.complaintsRepository.save(complaint);

    return this.getComplaintOrFail(id);
  }

  private async getComplaintOrFail(id: string) {
    const complaint = await this.complaintsRepository.findOne({
      where: {id},
      relations: {
        messages: true
      },
      order: {
        messages: {
          createdAt: 'ASC'
        }
      }
    });

    if (!complaint) {
      throw new NotFoundException('Жалоба не найдена');
    }

    return complaint;
  }

  async deleteComplaint(id: string, user: AuthUser) {
    const complaint = await this.getComplaintOrFail(id);

    if (complaint.createdBy !== user.id) {
      throw new ForbiddenException('Удалить жалобу может только её автор');
    }

    await this.complaintsRepository.remove(complaint);

    return {
      success: true,
      id
    };
  }
}
