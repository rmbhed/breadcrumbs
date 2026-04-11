import { Injectable } from '@nestjs/common';
import { CreateRecipeIngredientDto } from './dto/create-recipe-ingredient.dto';
import { UpdateRecipeIngredientDto } from './dto/update-recipe-ingredient.dto';

@Injectable()
export class RecipeIngredientService {
  async create(createRecipeIngredientDto: CreateRecipeIngredientDto): Promise<any> {
    return null;
  }

  async findAll(): Promise<any[]> {
    return [];
  }

  async findOne(id: number): Promise<any> {
    return null;
  }

  async update(id: number, updateRecipeIngredientDto: UpdateRecipeIngredientDto): Promise<any> {
    return null;
  }

  async remove(id: number): Promise<void> {
  }
}
