import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HttpService } from '@nestjs/axios';
import { CreateRecipeSourceDto } from './dto/create-recipe-source.dto';
import { UpdateRecipeSourceDto } from './dto/update-recipe-source.dto';
import { RecipeSource, RecipeSourceType } from './entities/recipe-source.entity';

@Injectable()
export class RecipeSourceService {
  constructor(
    @InjectRepository(RecipeSource)
    private recipeSourceRepo: Repository<RecipeSource>,
    private readonly httpService: HttpService,
  ) {}

  async create(dto: CreateRecipeSourceDto): Promise<RecipeSource> {
    if (dto.type === RecipeSourceType.BOOK && dto.url) {
      throw new BadRequestException('Books cannot have a URL');
    }
    if (dto.type === RecipeSourceType.URL && dto.pageNumber) {
      throw new BadRequestException('URLs cannot have page numbers');
    }

    const source = this.recipeSourceRepo.create(dto);
    const saved = await this.recipeSourceRepo.save(source);

    // Fire and forget — don't await, don't block the response
    if (saved.type === RecipeSourceType.URL && saved.url) {
      this.triggerScrape(saved.id, saved.url);
    }
    return saved
  }

  private triggerScrape(sourceId: number, url: string): void {
    const scraperUrl = process.env.SCRAPER_URL ?? 'http://localhost:5001';
    this.httpService
      .post(`${scraperUrl}/scrape`, { source_id: sourceId, url })
      .subscribe({
        next: () => { },
        error: (err) => console.error(`Failed to trigger scrape for source ${sourceId}: ${err.message}`),
      });
  }

  async findAll(type?: RecipeSourceType): Promise<RecipeSource[]> {
    const where = type ? { type } : {};
    return this.recipeSourceRepo.find({
      where,
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<RecipeSource> {
    const source = await this.recipeSourceRepo.findOne({ where: { id } });
    if (!source) {
      throw new NotFoundException(`RecipeSource #${id} not found`);
    }
    return source
  }

  async update(id: number, dto: UpdateRecipeSourceDto): Promise<RecipeSource> {
    const source = await this.findOne(id);
    Object.assign(source, dto);
    return this.recipeSourceRepo.save(source);
  }

  async remove(id: number): Promise<void> {
    const source = await this.findOne(id);
    await this.recipeSourceRepo.remove(source);
  }
}