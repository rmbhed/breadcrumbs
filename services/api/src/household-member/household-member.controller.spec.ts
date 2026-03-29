import { Test, TestingModule } from '@nestjs/testing';
import { HouseholdMemberController } from './household-member.controller';
import { HouseholdMemberService } from './household-member.service';

describe('HouseholdMemberController', () => {
  let controller: HouseholdMemberController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HouseholdMemberController],
      providers: [HouseholdMemberService],
    }).compile();

    controller = module.get<HouseholdMemberController>(HouseholdMemberController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
