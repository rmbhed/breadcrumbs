import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

export enum AgeGroup {
  ADULT = 'adult',
  CHILD = 'child',
}

@Entity()
export class HouseholdMember {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'enum', enum: AgeGroup, default: AgeGroup.ADULT })
  ageGroup: AgeGroup;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;
}
