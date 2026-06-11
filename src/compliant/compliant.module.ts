import {Module} from '@nestjs/common';
import {TypeOrmModule} from '@nestjs/typeorm';
import {ComplaintsController} from './compliant.controller';
import {ComplaintsService} from './compliant.service';
import {Complaint, ComplaintMessage} from '../typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Complaint, ComplaintMessage])],
  controllers: [ComplaintsController],
  providers: [ComplaintsService]
})
export class ComplaintsModule {}
