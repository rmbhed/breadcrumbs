import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DinnerLogService } from './dinner-log.service';
import { DinnerLogController } from './dinner-log.controller';
import { DinnerLog } from './entities/dinner-log.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DinnerLog])],
  controllers: [DinnerLogController],
  providers: [DinnerLogService],
})
export class DinnerLogModule {}
