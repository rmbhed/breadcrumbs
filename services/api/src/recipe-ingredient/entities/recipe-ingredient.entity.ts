import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Recipe } from '../../recipe/entities/recipe.entity';
import { Ingredient } from '../../ingredient/entities/ingredient.entity';

@Entity()
export class RecipeIngredient {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Recipe)
  @JoinColumn()
  recipe: Recipe;

  @ManyToOne(() => Ingredient)
  @JoinColumn()
  ingredient: Ingredient;

  @Column({ nullable: true })
  quantity: string;

  @Column({ nullable: true })
  unit: string;
}