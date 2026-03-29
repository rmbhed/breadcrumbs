import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RecipeSourceService } from './recipe-source.service';
import { CreateRecipeSourceDto } from './dto/create-recipe-source.dto';
import { UpdateRecipeSourceDto } from './dto/update-recipe-source.dto';

@Controller('recipe-source')
export class RecipeSourceController {
  constructor(private readonly recipeSourceService: RecipeSourceService) {}

  @Post()
  create(@Body() createRecipeSourceDto: CreateRecipeSourceDto) {
    return this.recipeSourceService.create(createRecipeSourceDto);
  }

  @Get()
  findAll() {
    return this.recipeSourceService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.recipeSourceService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRecipeSourceDto: UpdateRecipeSourceDto) {
    return this.recipeSourceService.update(+id, updateRecipeSourceDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.recipeSourceService.remove(+id);
  }
}
