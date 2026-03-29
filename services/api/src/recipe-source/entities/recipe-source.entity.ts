import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';

export enum RecipeSourceType {
    BOOK = 'book',
    URL = 'url',
    MEMORY = 'memory',
}

@Entity()
export class RecipeSource {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'enum', enum: RecipeSourceType })
  type: RecipeSourceType;

  @Column()
  title: string;

  @Column({ nullable: true })
  author: string;

  @Column({ nullable: true })
  url: string;

  @Column({ nullable: true })
  pageNumber: number;

  @CreateDateColumn()
  createdAt: Date;
}
