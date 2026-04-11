import { Injectable } from '@nestjs/common';
import { CreateIngredientDto } from './dto/create-ingredient.dto';
import { UpdateIngredientDto } from './dto/update-ingredient.dto';

@Injectable()
export class IngredientService {
  async create(createIngredientDto: CreateIngredientDto): Promise<any> {
    return null;
  }

  async findAll(): Promise<any[]> {
    return [];
  }

  async findOne(id: number): Promise<any> {
    return null;
  }

  async update(id: number, updateIngredientDto: UpdateIngredientDto): Promise<any> {
    return null;
  }

  async remove(id: number): Promise<void> {
  }
}
