import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { DinnerLog } from '../../dinner-log/entities/dinner-log.entity';
import { HouseholdMember } from '../../household-member/entities/household-member.entity';

@Entity()
export class EaterRating {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => DinnerLog)
  @JoinColumn()
  dinnerLog: DinnerLog;

  @ManyToOne(() => HouseholdMember)
  @JoinColumn()
  member: HouseholdMember;

  @Column({ type: 'int' })
  stars: number;

  @Column({ nullable: true, type: 'text' })
  note: string;

  @Column({ default: false })
  wouldAgain: boolean;

  @CreateDateColumn()
  createdAt: Date;
}