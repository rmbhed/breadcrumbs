import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn, CreateDateColumn } from 'typeorm';
import { Recipe } from '../../recipe/entities/recipe.entity';
import { EaterRating } from '../../eater-rating/entities/eater-rating.entity';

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

  @OneToMany(() => EaterRating, eaterRating => eaterRating.dinnerLog)
  eaterRatings: EaterRating[];
}