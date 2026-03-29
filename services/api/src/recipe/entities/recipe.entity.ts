import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { RecipeSource } from '../../recipe-source/entities/recipe-source.entity';

@Entity()
export class Recipe {
    @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @ManyToOne(() => RecipeSource, { nullable: true })
  @JoinColumn()
  source: RecipeSource;

  @Column({ nullable: true })
  cuisineTag: string;

  @Column({ nullable: true })
  scrapedAt: Date;

  @Column({ nullable: true, type: 'text' })
  notes: string;

  @CreateDateColumn()
  createdAt: Date;
}
