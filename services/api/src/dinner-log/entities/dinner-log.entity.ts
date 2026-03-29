import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { Recipe } from '../../recipe/entities/recipe.entity';

@Entity()
export class DinnerLog {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Recipe)
  @JoinColumn()
  recipe: Recipe;

  @Column({ type: 'date' })
  cookedOn: Date;

  @Column({ nullable: true, type: 'text' })
  cookNotes: string;

  @Column({ default: false })
  madeAgain: boolean;

  @CreateDateColumn()
  createdAt: Date;
}