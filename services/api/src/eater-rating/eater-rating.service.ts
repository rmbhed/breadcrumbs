import { Injectable } from '@nestjs/common';
import { CreateEaterRatingDto } from './dto/create-eater-rating.dto';
import { UpdateEaterRatingDto } from './dto/update-eater-rating.dto';

@Injectable()
export class EaterRatingService {
  async create(createEaterRatingDto: CreateEaterRatingDto): Promise<any> {
    return null;
  }

  async findAll(): Promise<any[]> {
    return [];
  }

  async findOne(id: number): Promise<any> {
    return null;
  }

  async update(id: number, updateEaterRatingDto: UpdateEaterRatingDto): Promise<any> {
    return null;
  }

  async remove(id: number): Promise<void> {
  }
}
