import { Injectable } from '@nestjs/common';
import { CreateRecipeDto } from './dto/create-recipe.dto';
import { UpdateRecipeDto } from './dto/update-recipe.dto';

@Injectable()
export class RecipeService {
  async create(createRecipeDto: CreateRecipeDto): Promise<any> {
    return null;
  }

  async findAll(): Promise<any[]> {
    return [];
  }

  async findOne(id: number): Promise<any> {
    return null;
  }

  async update(id: number, updateRecipeDto: UpdateRecipeDto): Promise<any> {
    return null;
  }

  async remove(id: number): Promise<void> {
  }
}
