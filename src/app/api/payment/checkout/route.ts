import { NextRequest, NextResponse } from 'next/server';
import azamPay from '@/lib/azampay';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { amount, currency, provider, accountNumber, externalId } = body;

        // Validate input
        if (!amount || !provider || !accountNumber) {
            return NextResponse.json(
                { success: false, message: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Initiate AzamPay checkout
        const result = await azamPay.initiateCheckout({
            amount,
            currency: currency || 'TZS',
            provider,
            accountNumber,
            externalId: externalId || `TXN-${Date.now()}`,
        });

        if (result.success) {
            // Store transaction in your database here
            // await db.collection('transactions').add({ ... });

            return NextResponse.json({
                success: true,
                message: 'Payment initiated successfully',
                data: result.data,
            });
        } else {
            return NextResponse.json(
                { success: false, message: result.message },
                { status: 400 }
            );
        }
    } catch (error) {
        console.error('Payment checkout error:', error);
        return NextResponse.json(
            { success: false, message: 'Internal server error' },
            { status: 500 }
        );
    }
}
