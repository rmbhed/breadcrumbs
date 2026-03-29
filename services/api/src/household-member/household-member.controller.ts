import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { HouseholdMemberService } from './household-member.service';
import { CreateHouseholdMemberDto } from './dto/create-household-member.dto';
import { UpdateHouseholdMemberDto } from './dto/update-household-member.dto';

@Controller('household-member')
export class HouseholdMemberController {
  constructor(private readonly householdMemberService: HouseholdMemberService) {}

  @Post()
  create(@Body() createHouseholdMemberDto: CreateHouseholdMemberDto) {
    return this.householdMemberService.create(createHouseholdMemberDto);
  }

  @Get()
  findAll() {
    return this.householdMemberService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.householdMemberService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateHouseholdMemberDto: UpdateHouseholdMemberDto) {
    return this.householdMemberService.update(+id, updateHouseholdMemberDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.householdMemberService.remove(+id);
  }
}
