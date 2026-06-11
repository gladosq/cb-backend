import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Request,
  UseGuards
} from '@nestjs/common';

import {ChangeComplaintStatusDto} from './dto/change-complaint-status.dto';
import {CreateComplaintDto} from './dto/create-complaint.dto';
import {CreateMessageDto} from './dto/create-message.dto';
import {JwtAuthGuard} from '../../libs/jwt-auth.guard';
import {ComplaintsService} from './compliant.service';

@Controller('complaints')
@UseGuards(JwtAuthGuard)
export class ComplaintsController {
  constructor(private readonly complaintsService: ComplaintsService) {}

  @Get()
  findAll(@Query('filter') filter?: 'all' | 'active' | 'discuss' | 'resolved') {
    return this.complaintsService.findAll(filter ?? 'all');
  }

  @Post()
  create(@Body() dto: CreateComplaintDto, @Request() req) {
    return this.complaintsService.create(dto, req.user);
  }

  @Patch(':id/status')
  changeStatus(@Param('id') id: string, @Body() dto: ChangeComplaintStatusDto) {
    return this.complaintsService.changeStatus(id, dto);
  }

  @Post(':id/messages')
  addMessage(
    @Param('id') id: string,
    @Body() dto: CreateMessageDto,
    @Request() req
  ) {
    return this.complaintsService.addMessage(id, dto, req.user);
  }

  @Patch(':id/resolve')
  resolve(@Param('id') id: string) {
    return this.complaintsService.resolve(id);
  }

  @Delete(':id')
  deleteComplaint(@Param('id') id: string, @Request() req) {
    return this.complaintsService.deleteComplaint(id, req.user);
  }
}
