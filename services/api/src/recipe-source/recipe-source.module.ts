import { Module } from '@nestjs/common';
import { RecipeSourceService } from './recipe-source.service';
import { RecipeSourceController } from './recipe-source.controller';

@Module({
  controllers: [RecipeSourceController],
  providers: [RecipeSourceService],
})
export class RecipeSourceModule {}
