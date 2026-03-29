import { Test, TestingModule } from '@nestjs/testing';
import { DinnerLogController } from './dinner-log.controller';
import { DinnerLogService } from './dinner-log.service';

describe('DinnerLogController', () => {
  let controller: DinnerLogController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DinnerLogController],
      providers: [DinnerLogService],
    }).compile();

    controller = module.get<DinnerLogController>(DinnerLogController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
