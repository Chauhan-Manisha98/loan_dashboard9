
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const products = [
    {
      name: 'EasyHome Flex',
      interest: 7.5,
      maxAmount: 500000,
      minCredit: 650,
      description: 'Home loan with flexible tenure and low documentation',
      features: ['Low APR', 'Flexible Tenure', 'Low Docs'],
    },
    {
      name: 'QuickPersonal Plus',
      interest: 14.2,
      maxAmount: 200000,
      minCredit: 600,
      description: 'Personal loan for salaried customers',
      features: ['Fast Disbursal', 'No Prepayment', 'Low Docs'],
    },
    {
      name: 'EduSmart Loan',
      interest: 9.5,
      maxAmount: 300000,
      minCredit: 620,
      description: 'Education loan for higher studies with flexible repayment',
      features: ['Low APR', 'Flexible Tenure', 'Salary Eligible'],
    },
    {
      name: 'AutoDrive Loan',
      interest: 10.5,
      maxAmount: 400000,
      minCredit: 640,
      description: 'Vehicle loan with quick disbursal',
      features: ['Fast Disbursal', 'Low Docs', 'Flexible Tenure'],
    },
    {
      name: 'HomeSecure Pro',
      interest: 8.2,
      maxAmount: 600000,
      minCredit: 680,
      description: 'Home loan with attractive APR and secure processing',
      features: ['Low APR', 'Low Docs', 'Credit Score ≥ 680'],
    },
    {
      name: 'FlexiPersonal Loan',
      interest: 12.5,
      maxAmount: 250000,
      minCredit: 610,
      description: 'Flexible personal loan for daily needs',
      features: ['Fast Disbursal', 'No Prepayment', 'Low Docs'],
    },
    {
      name: 'StudyAdvance',
      interest: 9.8,
      maxAmount: 350000,
      minCredit: 630,
      description: 'Loan for students pursuing higher education abroad',
      features: ['Low APR', 'Flexible Tenure', 'Salary Eligible'],
    },
    {
      name: 'Vehicle Max',
      interest: 11.0,
      maxAmount: 450000,
      minCredit: 640,
      description: 'Quick vehicle loan with easy repayment',
      features: ['Fast Disbursal', 'Flexible Tenure', 'Low Docs'],
    },
    {
      name: 'HomeLoan Advantage',
      interest: 7.9,
      maxAmount: 550000,
      minCredit: 660,
      description: 'Home loan with fast approval and low documentation',
      features: ['Low APR', 'Fast Disbursal', 'Credit Score ≥ 660'],
    },
    {
      name: 'QuickEdu Loan',
      interest: 10.2,
      maxAmount: 320000,
      minCredit: 625,
      description: 'Education loan with simple documentation',
      features: ['Low Docs', 'Flexible Tenure', 'Salary Eligible'],
    },
  ];

  for (const product of products) {
    await prisma.loanProduct.upsert({
      where: { name: product.name },
      update: {},
      create: product,
    });
  }

  console.log("✅ 10 Loan Products seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
