import { Test, TestingModule } from '@nestjs/testing';
import { RecipeSourceService } from './recipe-source.service';

describe('RecipeSourceService', () => {
  let service: RecipeSourceService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RecipeSourceService],
    }).compile();

    service = module.get<RecipeSourceService>(RecipeSourceService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
