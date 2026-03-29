import { PartialType } from '@nestjs/mapped-types';
import { CreateRecipeSourceDto } from './create-recipe-source.dto';

export class UpdateRecipeSourceDto extends PartialType(CreateRecipeSourceDto) {}
