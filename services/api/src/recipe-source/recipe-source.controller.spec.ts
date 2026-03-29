import { Test, TestingModule } from '@nestjs/testing';
import { RecipeSourceController } from './recipe-source.controller';
import { RecipeSourceService } from './recipe-source.service';

describe('RecipeSourceController', () => {
  let controller: RecipeSourceController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RecipeSourceController],
      providers: [RecipeSourceService],
    }).compile();

    controller = module.get<RecipeSourceController>(RecipeSourceController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
