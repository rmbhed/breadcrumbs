import { PartialType } from '@nestjs/mapped-types';
import { CreateDigestReportDto } from './create-digest-report.dto';

export class UpdateDigestReportDto extends PartialType(CreateDigestReportDto) {}
