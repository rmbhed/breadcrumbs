import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EaterRatingService } from './eater-rating.service';
import { EaterRatingController } from './eater-rating.controller';
import { EaterRating } from './entities/eater-rating.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EaterRating])],
  controllers: [EaterRatingController],
  providers: [EaterRatingService],
})
export class EaterRatingModule {}
