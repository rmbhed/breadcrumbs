import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class DigestReport {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'date' })
  weekOf: Date;

  @Column({ nullable: true })
  s3Key: string;

  @Column({ nullable: true })
  generatedAt: Date;

  @Column({ default: 'pending' })
  status: string;
}