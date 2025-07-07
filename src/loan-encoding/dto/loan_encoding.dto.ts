import { IsDateString, IsEmail, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { TOL, DURATION, COLR } from '../../app.constants';

export class LoanEncodingDTO {
  @IsString()
  @IsNotEmpty()
  lcn: string;

  @IsString()
  @IsNotEmpty()
  nod: string;

  @IsString()
  @IsNotEmpty()
  noc: string;

  @IsString()
  @IsNotEmpty()
  nog: string;

  @IsNumber()
  @IsNotEmpty()
  loan_amount: number;

  @IsEnum(TOL)
  @IsOptional()
  tol?: TOL;

  @IsEnum(DURATION)
    @IsOptional()
  duration?: DURATION;

  @IsDateString()
    @IsOptional()
  // @IsNotEmpty()
  date_of_loan?: Date;

  @IsNumber()
  @IsNotEmpty()
  sc: number;

  @IsEnum(COLR)
    @IsOptional()
  colr?: COLR;

  @IsNumber()
  @IsNotEmpty()
  lir: number;

  @IsDateString()
    @IsOptional()
  // @IsNotEmpty()
  fdd?: Date;

  @IsNumber()
  @IsNotEmpty()
  compint: number;

  @IsNumber()
  @IsNotEmpty()
  terms: number;

  @IsNumber()
  @IsNotEmpty()
  amount_to_be_received: number;

  @IsNumber()
  @IsNotEmpty()
  appdd: number;
}