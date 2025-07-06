import { PartialType } from "@nestjs/mapped-types"
import { LoanEncodingDTO } from "./loan_encoding.dto";

export class LoanEncodingUpdateDTO extends PartialType(LoanEncodingDTO) { }