import { Test, TestingModule } from '@nestjs/testing';
import { EaterRatingService } from './eater-rating.service';

describe('EaterRatingService', () => {
  let service: EaterRatingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EaterRatingService],
    }).compile();

    service = module.get<EaterRatingService>(EaterRatingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
