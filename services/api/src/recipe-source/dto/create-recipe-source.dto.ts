import { IsEnum, IsOptional, IsString, IsInt, IsUrl, ValidateIf } from 'class-validator';
import { RecipeSourceType } from '../entities/recipe-source.entity';

export class CreateRecipeSourceDto {
    @IsEnum(RecipeSourceType)
    type: RecipeSourceType

    @IsString()
    title: string;

    @IsString()
    @IsOptional()
    author?: string;

    @ValidateIf(o => o.type === RecipeSourceType.URL)
    @IsUrl()
    url?: string;

    @ValidateIf(o => o.type === RecipeSourceType.BOOK)
    @IsInt()
    @IsOptional()
    pageNumber?: number;
}
