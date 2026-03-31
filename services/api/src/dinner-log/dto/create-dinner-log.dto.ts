import { Type } from 'class-transformer';

import {
    IsInt,
    IsBoolean,
    IsOptional,
    IsString,
    IsDateString,
    IsArray,
    ValidateNested,
    Min,
    Max,
} from 'class-validator';

export class CreateEaterRatingDto {
    @IsInt()
    memberId: number;

    @IsInt()
    @Min(1)
    @Max(5)
    stars: number;

    @IsString()
    @IsOptional()
    note?: string;

    @IsBoolean()
    wouldAgain: boolean;
}

export class CreateDinnerLogDto {
    @IsInt()
    recipeId: number;

    @IsDateString()
    cookedOn: string;

    @IsString()
    @IsOptional()
    cookNotes?: string;

    @IsBoolean()
    @IsOptional()
    madeAgain?: boolean;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateEaterRatingDto)
    ratings: CreateEaterRatingDto[];
}
