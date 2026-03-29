import { Test, TestingModule } from '@nestjs/testing';
import { DigestReportService } from './digest-report.service';

describe('DigestReportService', () => {
  let service: DigestReportService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DigestReportService],
    }).compile();

    service = module.get<DigestReportService>(DigestReportService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
