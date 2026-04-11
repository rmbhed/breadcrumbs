import { Controller, Get, Post, Body, Patch, Param, Delete, Query, ParseIntPipe } from '@nestjs/common';
import { RecipeSourceService } from './recipe-source.service';
import { CreateRecipeSourceDto } from './dto/create-recipe-source.dto';
import { UpdateRecipeSourceDto } from './dto/update-recipe-source.dto';
import { RecipeSourceType } from './entities/recipe-source.entity';

@Controller('recipe-source')
export class RecipeSourceController {
  constructor(private readonly recipeSourceService: RecipeSourceService) {}

  @Post()
  create(@Body() createRecipeSourceDto: CreateRecipeSourceDto) {
    return this.recipeSourceService.create(createRecipeSourceDto);
  }

  @Get()
  findAll(@Query('type') type?: RecipeSourceType) {
    return this.recipeSourceService.findAll(type);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.recipeSourceService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateRecipeSourceDto: UpdateRecipeSourceDto) {
    return this.recipeSourceService.update(id, updateRecipeSourceDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.recipeSourceService.remove(id);
  }
}
