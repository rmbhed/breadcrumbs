import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateRecipeDto } from './dto/create-recipe.dto';
import { UpdateRecipeDto } from './dto/update-recipe.dto';
import { Recipe } from './entities/recipe.entity';

@Injectable()
export class RecipeService {
  constructor(
    @InjectRepository(Recipe)
    private recipeRepo: Repository<Recipe>,
  ) {}

  async create(dto: CreateRecipeDto): Promise<any> {
    const recipe = this.recipeRepo.create(dto);
    const saved = await this.recipeRepo.save(recipe);
    return saved
  }

  async findAll(): Promise<any[]> {
    return this.recipeRepo.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<any> {
    const recipe = await this.recipeRepo.findOne({ where: { id } });
    if (!recipe) {
      throw new NotFoundException(`Recipe #${id} not found`);
    }
    return recipe
  }

  async update(id: number, dto: UpdateRecipeDto): Promise<any> {
    const recipe = await this.findOne(id);
    Object.assign(recipe, dto);
    return this.recipeRepo.save(recipe);
  }

  async remove(id: number): Promise<void> {
    const recipe = await this.findOne(id);
    await this.recipeRepo.remove(recipe);
  }

  async getStatus(id: number): Promise<string | null> {
    const recipe = await this.findOne(id);
    return recipe.scrapeStatus
  }
}
