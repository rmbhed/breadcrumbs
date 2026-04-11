import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HttpModule } from '@nestjs/axios';
import { RecipeSourceService } from './recipe-source.service';
import { RecipeSourceController } from './recipe-source.controller';
import { RecipeSource } from './entities/recipe-source.entity';

@Module({
  imports: [TypeOrmModule.forFeature([RecipeSource]), HttpModule],
  controllers: [RecipeSourceController],
  providers: [RecipeSourceService],
})
export class RecipeSourceModule {}
