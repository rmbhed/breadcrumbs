import { Test, TestingModule } from '@nestjs/testing';
import { DigestReportController } from './digest-report.controller';
import { DigestReportService } from './digest-report.service';

describe('DigestReportController', () => {
  let controller: DigestReportController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DigestReportController],
      providers: [DigestReportService],
    }).compile();

    controller = module.get<DigestReportController>(DigestReportController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
