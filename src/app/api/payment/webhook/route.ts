import { NextRequest, NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase-admin';

export async function POST(req: NextRequest) {
    try {
        const data = await req.json();

        // Log the webhook payload for debugging
        console.log('Payment Webhook Received:', data);

        // Verify successful transaction
        // AzamPay sends { success: true, transactionStatus: 'Success', ... }
        if (data.success || data.transactionStatus === 'Success') {
            const externalId = data.externalId; // This should be "SUB-{userId}-{timestamp}"

            // Extract UserId from externalId
            // Assuming format: SUB-userId-timestamp
            const parts = externalId.split('-');
            if (parts.length >= 2) {
                const userId = parts[1];

                if (userId) {
                    await adminDb.collection('users').doc(userId).update({
                        isPremium: true,
                        subscriptionStatus: 'active',
                        lastPaymentDate: Date.now(),
                        expiryDate: Date.now() + (30 * 24 * 60 * 60 * 1000) // +30 days
                    });
                    console.log(`User ${userId} upgraded to Premium via Webhook`);
                }
            }
        }

        return NextResponse.json({ received: true });
    } catch (error) {
        console.error('Webhook Error:', error);
        return NextResponse.json({ error: 'Webhook handler failed' }, { status: 500 });
    }
}
