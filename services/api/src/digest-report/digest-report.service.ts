import { Injectable } from '@nestjs/common';
import { CreateDigestReportDto } from './dto/create-digest-report.dto';
import { UpdateDigestReportDto } from './dto/update-digest-report.dto';

@Injectable()
export class DigestReportService {
  async create(createDigestReportDto: CreateDigestReportDto): Promise<any> {
    return null;
  }

  async findAll(): Promise<any[]> {
    return [];
  }

  async findOne(id: number): Promise<any> {
    return null;
  }

  async update(id: number, updateDigestReportDto: UpdateDigestReportDto): Promise<any> {
    return null;
  }

  async remove(id: number): Promise<void> {
  }
}
