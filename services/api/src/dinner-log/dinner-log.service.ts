import { Injectable } from '@nestjs/common';
import { CreateDinnerLogDto } from './dto/create-dinner-log.dto';
import { UpdateDinnerLogDto } from './dto/update-dinner-log.dto';

@Injectable()
export class DinnerLogService {
  create(createDinnerLogDto: CreateDinnerLogDto) {
    return 'This action adds a new dinnerLog';
  }

  findAll() {
    return `This action returns all dinnerLog`;
  }

  findOne(id: number) {
    return `This action returns a #${id} dinnerLog`;
  }

  update(id: number, updateDinnerLogDto: UpdateDinnerLogDto) {
    return `This action updates a #${id} dinnerLog`;
  }

  remove(id: number) {
    return `This action removes a #${id} dinnerLog`;
  }
}
