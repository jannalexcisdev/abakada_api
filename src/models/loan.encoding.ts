import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { TOL, DURATION, COLR } from '../app.constants';

@Entity({ name: 'loan_encoding' })
export class LoanEncodingModel {
  @PrimaryGeneratedColumn({ type: 'int' })
  id: number;

  @Column({ type: 'varchar', nullable: false })
  lcn: string;

  @Column({ type: 'varchar', nullable: false })
  nod: string;

  @Column({ type: 'varchar', nullable: false })
  noc: string;

  @Column({ type: 'varchar', nullable: false})
  nog: string;

  @Column({ type: 'int', nullable: false })
  loan_amount: number;

  @Column({ type: 'enum', enum: TOL, nullable: false })
  tol?: TOL;

  @Column({ type: 'enum', enum: DURATION, nullable: false })
  duration?: DURATION;

  @Column({ type: 'date', nullable: false })
  date_of_loan: Date;

  @Column({ type: 'int', nullable: false })
  sc: number;

  @Column({ type: 'enum', enum: COLR, nullable: false })
  colr: COLR;

  @Column({ type: 'int', nullable: false })
  lir: number;

  @Column({ type: 'date', nullable: false })
  fdd: Date;

  @Column({ type: 'float', nullable: false })
  compint: number;

  @Column({ type: 'int', nullable: false })
  terms: number;

  @Column({ type: 'float', nullable: false })
  amount_to_be_received: number;

  @Column({ type: 'float', nullable: false })
  appdd: number;
}