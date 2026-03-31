import { IsDateString, IsOptional } from 'class-validator';

export class FilterDinnerLogDto {
    @IsOptional()
    @IsDateString()
    from?: string;

    @IsOptional()
    @IsDateString()
    to?: string;
}