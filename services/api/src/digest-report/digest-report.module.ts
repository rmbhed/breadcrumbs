import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DigestReportService } from './digest-report.service';
import { DigestReportController } from './digest-report.controller';
import { DigestReport } from './entities/digest-report.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DigestReport])],
  controllers: [DigestReportController],
  providers: [DigestReportService],
})
export class DigestReportModule {}
