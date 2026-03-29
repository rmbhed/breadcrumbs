import { Injectable } from '@nestjs/common';
import { CreateEaterRatingDto } from './dto/create-eater-rating.dto';
import { UpdateEaterRatingDto } from './dto/update-eater-rating.dto';

@Injectable()
export class EaterRatingService {
  create(createEaterRatingDto: CreateEaterRatingDto) {
    return 'This action adds a new eaterRating';
  }

  findAll() {
    return `This action returns all eaterRating`;
  }

  findOne(id: number) {
    return `This action returns a #${id} eaterRating`;
  }

  update(id: number, updateEaterRatingDto: UpdateEaterRatingDto) {
    return `This action updates a #${id} eaterRating`;
  }

  remove(id: number) {
    return `This action removes a #${id} eaterRating`;
  }
}
