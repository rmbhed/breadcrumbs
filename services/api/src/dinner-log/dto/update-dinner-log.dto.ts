import { PartialType } from '@nestjs/mapped-types';
import { CreateDinnerLogDto } from './create-dinner-log.dto';

export class UpdateDinnerLogDto extends PartialType(CreateDinnerLogDto) {}
