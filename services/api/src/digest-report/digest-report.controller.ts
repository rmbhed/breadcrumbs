import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DigestReportService } from './digest-report.service';
import { CreateDigestReportDto } from './dto/create-digest-report.dto';
import { UpdateDigestReportDto } from './dto/update-digest-report.dto';

@Controller('digest-report')
export class DigestReportController {
  constructor(private readonly digestReportService: DigestReportService) {}

  @Post()
  create(@Body() createDigestReportDto: CreateDigestReportDto) {
    return this.digestReportService.create(createDigestReportDto);
  }

  @Get()
  findAll() {
    return this.digestReportService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.digestReportService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDigestReportDto: UpdateDigestReportDto) {
    return this.digestReportService.update(+id, updateDigestReportDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.digestReportService.remove(+id);
  }
}
