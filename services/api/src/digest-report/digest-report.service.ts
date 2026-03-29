import { Injectable } from '@nestjs/common';
import { CreateDigestReportDto } from './dto/create-digest-report.dto';
import { UpdateDigestReportDto } from './dto/update-digest-report.dto';

@Injectable()
export class DigestReportService {
  create(createDigestReportDto: CreateDigestReportDto) {
    return 'This action adds a new digestReport';
  }

  findAll() {
    return `This action returns all digestReport`;
  }

  findOne(id: number) {
    return `This action returns a #${id} digestReport`;
  }

  update(id: number, updateDigestReportDto: UpdateDigestReportDto) {
    return `This action updates a #${id} digestReport`;
  }

  remove(id: number) {
    return `This action removes a #${id} digestReport`;
  }
}
