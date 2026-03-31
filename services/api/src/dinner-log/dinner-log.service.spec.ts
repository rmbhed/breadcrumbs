import { Test, TestingModule } from '@nestjs/testing';
import { DinnerLogService } from './dinner-log.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { DinnerLog } from './entities/dinner-log.entity';
import { EaterRating } from '../eater-rating/entities/eater-rating.entity';
import { Recipe } from '../recipe/entities/recipe.entity';
import { HouseholdMember } from '../household-member/entities/household-member.entity';
import { DataSource } from 'typeorm';
import { NotFoundException } from '@nestjs/common';

const mockRecipe = { id: 1, name: 'Indian lentil-cauliflower soup' };
const mockMember = { id: 1, name: 'Rebecca' };
const mockLog = { id: 1, recipe: mockRecipe, cookedOn: '2026-03-28', eaterRatings: [] };

const mockDinnerLogRepo = {
  find: jest.fn(),
  findOne: jest.fn(),
  save: jest.fn(),
  remove: jest.fn(),
};

const mockEaterRatingRepo = {
  save: jest.fn(),
};

const mockRecipeRepo = {
  findOneBy: jest.fn(),
};

const mockMemberRepo = {
  findByIds: jest.fn(),
};

const mockDataSource = {
  transaction: jest.fn(),
};

describe('DinnerLogService', () => {
  let service: DinnerLogService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DinnerLogService,
        { provide: getRepositoryToken(DinnerLog), useValue: mockDinnerLogRepo },
        { provide: getRepositoryToken(EaterRating), useValue: mockEaterRatingRepo },
        { provide: getRepositoryToken(Recipe), useValue: mockRecipeRepo },
        { provide: getRepositoryToken(HouseholdMember), useValue: mockMemberRepo },
        { provide: DataSource, useValue: mockDataSource },
      ],
    }).compile();

    service = module.get<DinnerLogService>(DinnerLogService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of dinner logs', async() => {
      mockDinnerLogRepo.find.mockResolvedValue([mockLog]);

      const result = await service.findAll({});

      expect(result).toEqual([mockLog]);
      expect(mockDinnerLogRepo.find).toHaveBeenCalledTimes(1);
    });

    it('should pass date filters to the repository', async () => {
      mockDinnerLogRepo.find.mockResolvedValue([mockLog]);

      await service.findAll({ from: '2026-03-28', to: '2026-03-29' });

      const callArg = mockDinnerLogRepo.find.mock.calls[0][0];
      expect(callArg.where.cookedOn).toBeDefined();
    });
  });

  describe('findOne', () => {
    it('should return a dinner log by id', async () => {
      mockDinnerLogRepo.findOne.mockResolvedValue(mockLog);

      const result = await service.findOne(1);

      expect(result).toEqual(mockLog);
      expect(mockDinnerLogRepo.findOne).toHaveBeenCalledWith(
        expect.objectContaining({ where: { id: 1 } })
      );
    });

    it('should throw NotFoundException if log not found', async () => {
      mockDinnerLogRepo.findOne.mockResolvedValue(null);

      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('create', () => {
    it('should throw NotFoundException if recipe not found', async () => {
      mockRecipeRepo.findOneBy.mockResolvedValue(null);

      await expect(service.create({
        recipeId: 999,
        cookedOn: '2026-03-28',
        ratings: [],
      })).rejects.toThrow(NotFoundException);
    });

    it('should throw NotFoundException if any member not found', async () => {
      mockRecipeRepo.findOneBy.mockResolvedValue(mockRecipe);
      mockMemberRepo.findByIds.mockResolvedValue([]);

      await expect(service.create({
        recipeId: 1,
        cookedOn: '2026-03-28',
        ratings: [{ memberId: 999, stars: 4, wouldAgain: true }],
      })).rejects.toThrow(NotFoundException);
    });

    it('should create a dinner log and return it with relations', async () => {
      mockRecipeRepo.findOneBy.mockResolvedValue(mockRecipe);
      mockMemberRepo.findByIds.mockResolvedValue([mockMember]);
      mockDataSource.transaction.mockImplementation(async (cb) => cb({
        save: jest.fn().mockResolvedValue({ id: 1 }),
      }));
      mockDinnerLogRepo.findOne.mockResolvedValue(mockLog);

      const result = await service.create({
        recipeId: 1,
        cookedOn: '2026-03-28',
        ratings: [{ memberId: 1, stars: 4, wouldAgain: true }],
      });

      expect(result).toEqual(mockLog);
      expect(mockDataSource.transaction).toHaveBeenCalledTimes(1);
    });
  });

  describe('remove', () => {
    it('should throw NotFoundException if log not found', async () => {
      mockDinnerLogRepo.findOne.mockResolvedValue(null);

      await expect(service.remove(999)).rejects.toThrow(NotFoundException);
    });

    it('should remove the log if found', async () => {
      mockDinnerLogRepo.findOne.mockResolvedValue(mockLog);
      mockDinnerLogRepo.remove.mockResolvedValue(undefined);

      await service.remove(1);

      expect(mockDinnerLogRepo.remove).toHaveBeenCalledWith(mockLog);
    });
  });
});
