import { Test, TestingModule } from '@nestjs/testing';
import { DinnerLogController } from './dinner-log.controller';
import { DinnerLogService } from './dinner-log.service';
import { mock } from 'node:test';

const mockDinnerLogService = {
  create: jest.fn(),
  findAll: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
};

describe('DinnerLogController', () => {
  let controller: DinnerLogController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DinnerLogController],
      providers: [
        { provide: DinnerLogService, useValue: mockDinnerLogService }
      ],
    }).compile();

    controller = module.get<DinnerLogController>(DinnerLogController);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
