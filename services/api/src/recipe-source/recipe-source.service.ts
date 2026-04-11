import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateRecipeSourceDto } from './dto/create-recipe-source.dto';
import { UpdateRecipeSourceDto } from './dto/update-recipe-source.dto';
import { RecipeSource, RecipeSourceType } from './entities/recipe-source.entity';

@Injectable()
export class RecipeSourceService {
  constructor(
    @InjectRepository(RecipeSource)
    private recipeSourceRepo: Repository<RecipeSource>,
  ) {}

  async create(dto: CreateRecipeSourceDto): Promise<RecipeSource> {
    if (dto.type === RecipeSourceType.BOOK && dto.url) {
      throw new BadRequestException('Books cannot have a URL');
    }
    if (dto.type === RecipeSourceType.URL && dto.pageNumber) {
      throw new BadRequestException('URLs cannot have page numbers');
    }

    const source = this.recipeSourceRepo.create(dto);
    return this.recipeSourceRepo.save(source);
  }

  async findAll(type?: RecipeSourceType): Promise<RecipeSource[]> {
    const where = type ? { type } : {};
    return this.recipeSourceRepo.find({
      where,
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<RecipeSource> {
    const source = await this.recipeSourceRepo.findOne({ where: { id } });
    if (!source) {
      throw new NotFoundException(`RecipeSource #${id} not found`);
    }
    return source
  }

  async update(id: number, dto: UpdateRecipeSourceDto): Promise<RecipeSource> {
    const source = await this.findOne(id);
    Object.assign(source, dto);
    return this.recipeSourceRepo.save(source);
  }

  async remove(id: number): Promise<void> {
    const source = await this.findOne(id);
    await this.recipeSourceRepo.remove(source);
  }
}