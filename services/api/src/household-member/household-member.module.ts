import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HouseholdMemberService } from './household-member.service';
import { HouseholdMemberController } from './household-member.controller';
import { HouseholdMember } from './entities/household-member.entity';

@Module({
  imports: [TypeOrmModule.forFeature([HouseholdMember])],
  controllers: [HouseholdMemberController],
  providers: [HouseholdMemberService],
})
export class HouseholdMemberModule {}
