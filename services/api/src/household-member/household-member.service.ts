import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateHouseholdMemberDto } from './dto/create-household-member.dto';
import { UpdateHouseholdMemberDto } from './dto/update-household-member.dto';
import { HouseholdMember } from './entities/household-member.entity';
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class HouseholdMemberService {
  constructor(
    @InjectRepository(HouseholdMember)
    private householdMemberRepo: Repository<HouseholdMember>,
  ) {}

  async create(createHouseholdMemberDto: CreateHouseholdMemberDto): Promise<any> {
    return null;
  }

  async findAll(): Promise<HouseholdMember[]> {
    return this.householdMemberRepo.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<HouseholdMember> {
    const source = await this.householdMemberRepo.findOne({ where: { id } });
    if (!source) {
      throw new NotFoundException(`HouseholdMember #${id} not found`);
    }
    return source
  }

  async update(id: number, updateHouseholdMemberDto: UpdateHouseholdMemberDto): Promise<any> {
    return null;
  }

  async remove(id: number): Promise<void> {
  }
}
