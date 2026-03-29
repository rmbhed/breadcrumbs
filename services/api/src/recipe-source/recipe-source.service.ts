import { Injectable } from '@nestjs/common';
import { CreateRecipeSourceDto } from './dto/create-recipe-source.dto';
import { UpdateRecipeSourceDto } from './dto/update-recipe-source.dto';

@Injectable()
export class RecipeSourceService {
  create(createRecipeSourceDto: CreateRecipeSourceDto) {
    return 'This action adds a new recipeSource';
  }

  findAll() {
    return `This action returns all recipeSource`;
  }

  findOne(id: number) {
    return `This action returns a #${id} recipeSource`;
  }

  update(id: number, updateRecipeSourceDto: UpdateRecipeSourceDto) {
    return `This action updates a #${id} recipeSource`;
  }

  remove(id: number) {
    return `This action removes a #${id} recipeSource`;
  }
}
