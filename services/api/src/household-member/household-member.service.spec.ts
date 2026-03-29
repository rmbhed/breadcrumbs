import { Test, TestingModule } from '@nestjs/testing';
import { HouseholdMemberService } from './household-member.service';

describe('HouseholdMemberService', () => {
  let service: HouseholdMemberService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [HouseholdMemberService],
    }).compile();

    service = module.get<HouseholdMemberService>(HouseholdMemberService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
