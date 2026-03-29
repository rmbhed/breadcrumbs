import { Test, TestingModule } from '@nestjs/testing';
import { DinnerLogService } from './dinner-log.service';

describe('DinnerLogService', () => {
  let service: DinnerLogService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DinnerLogService],
    }).compile();

    service = module.get<DinnerLogService>(DinnerLogService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
