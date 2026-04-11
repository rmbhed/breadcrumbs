import { Test, TestingModule } from '@nestjs/testing';
import { RecipeSourceService } from './recipe-source.service';
import { RecipeSource, RecipeSourceType } from './entities/recipe-source.entity';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException, BadRequestException } from '@nestjs/common';

const mockBook = { id: 1, type: RecipeSourceType.BOOK, title: 'Oh She Glows', author: 'Angela Liddon', pageNumber: 42 };
const mockUrl = { id: 2, type: RecipeSourceType.URL, title: 'Feasting at Home', url: 'https://www.feastingathome.com' };

const mockRecipeSourceRepo = {
  create: jest.fn(),
  save: jest.fn(),
  find: jest.fn(),
  findOne: jest.fn(),
  remove: jest.fn(),
};

describe('RecipeSourceService', () => {
  let service: RecipeSourceService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RecipeSourceService,
        { provide: getRepositoryToken(RecipeSource), useValue: mockRecipeSourceRepo },
      ],
    }).compile();

    service = module.get<RecipeSourceService>(RecipeSourceService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return all sources when no type filter provided', async () => {
      mockRecipeSourceRepo.find.mockResolvedValue([mockBook, mockUrl]);

      const result = await service.findAll();

      expect(result).toEqual([mockBook, mockUrl]);
      expect(mockRecipeSourceRepo.find).toHaveBeenCalledWith(
        expect.objectContaining( { where: {} })
      );
    });

    it('should filter by type when provided', async() => {
      mockRecipeSourceRepo.find.mockResolvedValue([mockBook]);

      const result = await service.findAll(RecipeSourceType.BOOK);

      expect(result).toEqual([mockBook]);
      expect(mockRecipeSourceRepo.find).toHaveBeenCalledWith(
        expect.objectContaining( { where: { type : RecipeSourceType.BOOK } })
      );
    });
  });

  describe('findOne', () => {
    it('should return a source by id', async() => {
      mockRecipeSourceRepo.findOne.mockResolvedValue(mockBook);

      const result = await service.findOne(1);

      expect(result).toEqual(mockBook);
    });
    it('should throw NotFoundException if source not found', async () => {
      mockRecipeSourceRepo.findOne.mockResolvedValue(null);

      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('create', () => {
    it('should throw BadRequestException if book has a url', async () => {
      await expect(service.create({
        type: RecipeSourceType.BOOK,
        title: 'Oh She Glows',
        url: 'https://ohsheglows.com',
      })).rejects.toThrow(BadRequestException);
    });

    it('should throw BadRequestException if url has a pageNumber', async () => {
      await expect(service.create({
        type: RecipeSourceType.URL,
        title: 'Feasting at Home',
        url: 'https://www.feastingathome.com',
        pageNumber: 42,
      })).rejects.toThrow(BadRequestException);
    });

    it('should create and return a book source', async () => {
      mockRecipeSourceRepo.create.mockReturnValue(mockBook);
      mockRecipeSourceRepo.save.mockResolvedValue(mockBook);

      const result = await service.create({
        type: RecipeSourceType.BOOK,
        title: 'Oh She Glows',
        author: 'Angela Liddon',
      });

      expect(result).toEqual(mockBook);
      expect(mockRecipeSourceRepo.save).toHaveBeenCalledTimes(1);
    });
  });

  describe('remove', () => {
    it('should throw NotFoundException if source not found', async () => {
      mockRecipeSourceRepo.findOne.mockResolvedValue(null);

      await expect(service.remove(999)).rejects.toThrow(NotFoundException);
    });

    it('should remove the source if found', async () => {
      mockRecipeSourceRepo.findOne.mockResolvedValue(mockBook);
      mockRecipeSourceRepo.remove.mockResolvedValue(undefined);

      await service.remove(1);

      expect(mockRecipeSourceRepo.remove).toHaveBeenCalledWith(mockBook);
    });
  });
});
