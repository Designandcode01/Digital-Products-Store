import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    // Get active bank account details
    const bankAccounts = await prisma.bankAccount.findMany({
      where: { isActive: true },
      orderBy: { createdAt: 'asc' }
    });
    
    // Default bank details if none in database
    const defaultAccounts = [
      {
        bankName: "Bank Al Habib",
        accountTitle: "PakExpo Global (Private) Limited",
        accountNumber: "1234-567890-01",
        iban: "PK41BAHL1234567890123456",
        branchCode: "0123"
      },
      {
        bankName: "Easypaisa",
        accountTitle: "PakExpo Global",
        accountNumber: "03123456789",
        iban: "EP000123456789",
        branchCode: "EP001"
      }
    ];
    
    return NextResponse.json({
      success: true,
      accounts: bankAccounts.length > 0 ? bankAccounts : defaultAccounts
    });
  } catch (error) {
    console.error('Error fetching bank accounts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch bank details' },
      { status: 500 }
    );
  }
}