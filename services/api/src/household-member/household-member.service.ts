import { Injectable } from '@nestjs/common';
import { CreateHouseholdMemberDto } from './dto/create-household-member.dto';
import { UpdateHouseholdMemberDto } from './dto/update-household-member.dto';

@Injectable()
export class HouseholdMemberService {
  create(createHouseholdMemberDto: CreateHouseholdMemberDto) {
    return 'This action adds a new householdMember';
  }

  findAll() {
    return `This action returns all householdMember`;
  }

  findOne(id: number) {
    return `This action returns a #${id} householdMember`;
  }

  update(id: number, updateHouseholdMemberDto: UpdateHouseholdMemberDto) {
    return `This action updates a #${id} householdMember`;
  }

  remove(id: number) {
    return `This action removes a #${id} householdMember`;
  }
}
