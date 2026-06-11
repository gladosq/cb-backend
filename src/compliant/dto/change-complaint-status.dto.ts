import {IsEnum} from 'class-validator';
import {ComplaintStatus} from '../../../types/compliant';

export class ChangeComplaintStatusDto {
  @IsEnum(ComplaintStatus)
  status: ComplaintStatus;
}
