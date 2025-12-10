/*
  Warnings:

  - You are about to drop the column `description` on the `LoanProduct` table. All the data in the column will be lost.
  - You are about to drop the column `interest` on the `LoanProduct` table. All the data in the column will be lost.
  - You are about to drop the column `maxAmount` on the `LoanProduct` table. All the data in the column will be lost.
  - You are about to drop the column `minCredit` on the `LoanProduct` table. All the data in the column will be lost.
  - Added the required column `bank` to the `LoanProduct` table without a default value. This is not possible if the table is not empty.
  - Added the required column `disbursal_speed` to the `LoanProduct` table without a default value. This is not possible if the table is not empty.
  - Added the required column `docs_level` to the `LoanProduct` table without a default value. This is not possible if the table is not empty.
  - Added the required column `min_credit_score` to the `LoanProduct` table without a default value. This is not possible if the table is not empty.
  - Added the required column `min_income` to the `LoanProduct` table without a default value. This is not possible if the table is not empty.
  - Added the required column `prepayment_allowed` to the `LoanProduct` table without a default value. This is not possible if the table is not empty.
  - Added the required column `rate_apr` to the `LoanProduct` table without a default value. This is not possible if the table is not empty.
  - Added the required column `summary` to the `LoanProduct` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tenure_max_months` to the `LoanProduct` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tenure_min_months` to the `LoanProduct` table without a default value. This is not possible if the table is not empty.
  - Added the required column `type` to the `LoanProduct` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "LoanProduct" DROP COLUMN "description",
DROP COLUMN "interest",
DROP COLUMN "maxAmount",
DROP COLUMN "minCredit",
ADD COLUMN     "bank" TEXT NOT NULL,
ADD COLUMN     "disbursal_speed" TEXT NOT NULL,
ADD COLUMN     "docs_level" TEXT NOT NULL,
ADD COLUMN     "min_credit_score" INTEGER NOT NULL,
ADD COLUMN     "min_income" INTEGER NOT NULL,
ADD COLUMN     "prepayment_allowed" BOOLEAN NOT NULL,
ADD COLUMN     "rate_apr" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "summary" TEXT NOT NULL,
ADD COLUMN     "tenure_max_months" INTEGER NOT NULL,
ADD COLUMN     "tenure_min_months" INTEGER NOT NULL,
ADD COLUMN     "type" TEXT NOT NULL;
