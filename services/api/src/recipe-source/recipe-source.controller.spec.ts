import { Test, TestingModule } from '@nestjs/testing';
import { RecipeSourceController } from './recipe-source.controller';
import { RecipeSourceService } from './recipe-source.service';

const mockRecipeSourceRepo = {
  create: jest.fn(),
  save: jest.fn(),
  find: jest.fn(),
  findOne: jest.fn(),
  remove: jest.fn(),
};

describe('RecipeSourceController', () => {
  let controller: RecipeSourceController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RecipeSourceController],
      providers: [
        { provide: RecipeSourceService, useValue: mockRecipeSourceRepo }
      ],
    }).compile();

    controller = module.get<RecipeSourceController>(RecipeSourceController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
