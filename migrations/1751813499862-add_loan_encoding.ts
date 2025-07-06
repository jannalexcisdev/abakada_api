import { MigrationInterface, QueryRunner } from "typeorm";

export class AddLoanEncoding1751813499862 implements MigrationInterface {
    name = 'AddLoanEncoding1751813499862'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."loan_encoding_tol_enum" AS ENUM('INSTALLMENT', 'ONETIMEPAYMENT')`);
        await queryRunner.query(`CREATE TYPE "public"."loan_encoding_duration_enum" AS ENUM('1', '2', '3', '4', '5', '6')`);
        await queryRunner.query(`CREATE TYPE "public"."loan_encoding_colr_enum" AS ENUM('NA', 'LOT', 'MOTORVEHICLE')`);
        await queryRunner.query(`CREATE TABLE "loan_encoding" ("id" SERIAL NOT NULL, "lcn" character varying NOT NULL, "nod" character varying NOT NULL, "noc" character varying NOT NULL, "nog" character varying NOT NULL, "loan_amount" integer NOT NULL, "tol" "public"."loan_encoding_tol_enum" NOT NULL, "duration" "public"."loan_encoding_duration_enum" NOT NULL, "date_of_loan" date NOT NULL, "sc" integer NOT NULL, "colr" "public"."loan_encoding_colr_enum" NOT NULL, "lir" integer NOT NULL, "fdd" date NOT NULL, "compint" integer NOT NULL, "terms" integer NOT NULL, "amount_to_be_received" integer NOT NULL, "appdd" integer NOT NULL, CONSTRAINT "PK_8f3e17ee6c7e823ebde0a1fdb44" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "loan_encoding"`);
        await queryRunner.query(`DROP TYPE "public"."loan_encoding_colr_enum"`);
        await queryRunner.query(`DROP TYPE "public"."loan_encoding_duration_enum"`);
        await queryRunner.query(`DROP TYPE "public"."loan_encoding_tol_enum"`);
    }

}
