import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource, Between, MoreThanOrEqual, LessThanOrEqual } from 'typeorm';
import { CreateDinnerLogDto } from './dto/create-dinner-log.dto';
import { UpdateDinnerLogDto } from './dto/update-dinner-log.dto';
import { DinnerLog } from './entities/dinner-log.entity';
import { EaterRating } from '../eater-rating/entities/eater-rating.entity';
import { Recipe } from '../recipe/entities/recipe.entity';
import { HouseholdMember } from '../household-member/entities/household-member.entity';
import { windowCount } from 'rxjs';
import { FilterDinnerLogDto } from './dto/filter-dinner-log.dto';

@Injectable()
export class DinnerLogService {
  constructor(
    @InjectRepository(DinnerLog)
    private dinnerLogRepo: Repository<DinnerLog>,
    @InjectRepository(EaterRating)
    private eaterRatingRepo: Repository<EaterRating>,
    @InjectRepository(Recipe)
    private recipeRepo: Repository<Recipe>,
    @InjectRepository(HouseholdMember)
    private memberRepo: Repository<HouseholdMember>,
    private datasource: DataSource,
  ) {}

  async create(dto: CreateDinnerLogDto): Promise<DinnerLog> {
    const recipe = await this.recipeRepo.findOneByOrFail({ id: dto.recipeId })
    if (!recipe) {
      throw new NotFoundException(`Recipe #${dto.recipeId} not found`);
    }

    // Validate all member IDs exist before we start writing anything
    const memberIds = dto.ratings.map(r => r.memberId);
    const members = await this.memberRepo.findByIds(memberIds);
    if (members.length !== memberIds.length) {
      throw new NotFoundException(`One or more household members not found`);
    }

    const logId = await this.datasource.transaction(async manager => {
      const log = await manager.save(DinnerLog, {
        recipe,
        cookedOn: new Date(dto.cookedOn),
        cookNotes: dto.cookNotes,
        madeAgain: dto.madeAgain ?? false,
      });

      const ratings = dto.ratings.map(r => ({
        dinnerLog: log,
        member: { id: r.memberId } as HouseholdMember,
        stars: r.stars,
        note: r.note,
        wouldAgain: r.wouldAgain,
      }));
      await manager.save(EaterRating, ratings);
      return log.id;
    });

    return this.findOne(logId);
  }

  async findAll(filters: FilterDinnerLogDto): Promise<DinnerLog[]> {
    const where: any = {};

    if (filters.from && filters.to) {
      where.cookedOn = Between(filters.from, filters.to)
    } else if (filters.from) {
      where.cookedOn = MoreThanOrEqual(filters.from);
    } else if (filters.to) {
      where.cookedOn = LessThanOrEqual(filters.to);
    }

    return this.dinnerLogRepo.find({
      where,
      relations: {
        recipe: { source: true },
        eaterRatings: { member: true },
      },
      order: { cookedOn: 'DESC' },
    })
  }

  async findOne(id: number): Promise<DinnerLog> {
    const log = await this.dinnerLogRepo.findOne({
      where: { id },
      relations: {
        recipe: { source: true },
        eaterRatings: { member: true },
      },
    });
    if (!log) {
      throw new NotFoundException(`Dinner Log #${id} not found`);
    }
    return log;
  }

  async update(id: number, dto: UpdateDinnerLogDto): Promise<DinnerLog> {
    const log = await this.findOne(id);
    Object.assign(log, dto);
    await this.dinnerLogRepo.save(log);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const log = await this.findOne(id);
    await this.dinnerLogRepo.remove(log);
  }
}
