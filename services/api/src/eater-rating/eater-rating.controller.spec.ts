import { Test, TestingModule } from '@nestjs/testing';
import { EaterRatingController } from './eater-rating.controller';
import { EaterRatingService } from './eater-rating.service';

describe('EaterRatingController', () => {
  let controller: EaterRatingController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EaterRatingController],
      providers: [EaterRatingService],
    }).compile();

    controller = module.get<EaterRatingController>(EaterRatingController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
