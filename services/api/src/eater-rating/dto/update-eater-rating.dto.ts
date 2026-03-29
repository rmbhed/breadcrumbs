import { PartialType } from '@nestjs/mapped-types';
import { CreateEaterRatingDto } from './create-eater-rating.dto';

export class UpdateEaterRatingDto extends PartialType(CreateEaterRatingDto) {}
