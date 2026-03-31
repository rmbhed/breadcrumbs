import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DinnerLogService } from './dinner-log.service';
import { DinnerLogController } from './dinner-log.controller';
import { DinnerLog } from './entities/dinner-log.entity';
import { EaterRating } from '../eater-rating/entities/eater-rating.entity';
import { Recipe } from '../recipe/entities/recipe.entity';
import { HouseholdMember } from 'src/household-member/entities/household-member.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DinnerLog, EaterRating, Recipe, HouseholdMember])],
  controllers: [DinnerLogController],
  providers: [DinnerLogService],
})
export class DinnerLogModule {}
