import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { EaterRatingService } from './eater-rating.service';
import { CreateEaterRatingDto } from './dto/create-eater-rating.dto';
import { UpdateEaterRatingDto } from './dto/update-eater-rating.dto';

@Controller('eater-rating')
export class EaterRatingController {
  constructor(private readonly eaterRatingService: EaterRatingService) {}

  @Post()
  create(@Body() createEaterRatingDto: CreateEaterRatingDto) {
    return this.eaterRatingService.create(createEaterRatingDto);
  }

  @Get()
  findAll() {
    return this.eaterRatingService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.eaterRatingService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateEaterRatingDto: UpdateEaterRatingDto) {
    return this.eaterRatingService.update(+id, updateEaterRatingDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.eaterRatingService.remove(+id);
  }
}
