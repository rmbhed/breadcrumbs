import { Controller, Get, Post, Body, Patch, Param, Delete, Query, ParseIntPipe } from '@nestjs/common';
import { DinnerLogService } from './dinner-log.service';
import { CreateDinnerLogDto } from './dto/create-dinner-log.dto';
import { UpdateDinnerLogDto } from './dto/update-dinner-log.dto';
import { FilterDinnerLogDto } from './dto/filter-dinner-log.dto';

@Controller('dinner-log')
export class DinnerLogController {
  constructor(private readonly dinnerLogService: DinnerLogService) {}

  @Post()
  create(@Body() createDinnerLogDto: CreateDinnerLogDto) {
    return this.dinnerLogService.create(createDinnerLogDto);
  }

  @Get()
  findAll(@Query() filters: FilterDinnerLogDto) {
    return this.dinnerLogService.findAll(filters);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.dinnerLogService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateDinnerLogDto: UpdateDinnerLogDto) {
    return this.dinnerLogService.update(id, updateDinnerLogDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.dinnerLogService.remove(id);
  }
}
