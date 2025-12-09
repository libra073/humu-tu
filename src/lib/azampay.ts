// AzamPay Payment Service
// Documentation: https://developers.azampay.co.tz/

export interface AzamPayConfig {
    appName: string;
    clientId: string;
    clientSecret: string;
    apiKey: string;
    environment: 'sandbox' | 'production';
}

export interface AzamPayCheckoutRequest {
    amount: string;
    currency: 'TZS';
    externalId: string;
    provider: 'Airtel' | 'Tigo' | 'Halopesa' | 'Azampesa' | 'Mpesa';
    accountNumber: string; // Phone number
}

export interface AzamPayCheckoutResponse {
    success: boolean;
    message: string;
    data?: {
        transactionId: string;
        provider: string;
    };
}

class AzamPayService {
    private config: AzamPayConfig;
    private baseUrl: string;
    private accessToken: string | null = null;

    constructor(config: AzamPayConfig) {
        this.config = config;
        this.baseUrl = config.environment === 'production'
            ? 'https://api.azampay.co.tz'
            : 'https://sandbox.azampay.co.tz';
    }

    /**
     * Get OAuth access token
     */
    private async getAccessToken(): Promise<string> {
        if (this.accessToken) return this.accessToken;

        const response = await fetch(`${this.baseUrl}/AppRegistration/GenerateToken`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                appName: this.config.appName,
                clientId: this.config.clientId,
                clientSecret: this.config.clientSecret,
            }),
        });

        const data = await response.json();
        this.accessToken = data.data.accessToken;
        return this.accessToken!;
    }

    /**
     * Initiate mobile money checkout
     */
    async initiateCheckout(request: AzamPayCheckoutRequest): Promise<AzamPayCheckoutResponse> {
        try {
            const token = await this.getAccessToken();

            const response = await fetch(`${this.baseUrl}/azampay/mno/checkout`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                    'X-API-Key': this.config.apiKey,
                },
                body: JSON.stringify(request),
            });

            const data = await response.json();
            return {
                success: data.success || false,
                message: data.message || 'Payment initiated',
                data: data.data,
            };
        } catch (error) {
            console.error('AzamPay checkout error:', error);
            return {
                success: false,
                message: 'Failed to initiate payment',
            };
        }
    }

    /**
     * Check transaction status
     */
    async checkTransactionStatus(transactionId: string): Promise<any> {
        try {
            const token = await this.getAccessToken();

            const response = await fetch(
                `${this.baseUrl}/api/v1/Partner/GetTranscation/${transactionId}`,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'X-API-Key': this.config.apiKey,
                    },
                }
            );

            return await response.json();
        } catch (error) {
            console.error('Transaction status check error:', error);
            return null;
        }
    }
}

// Initialize AzamPay (will use env variables in production)
export const azamPay = new AzamPayService({
    appName: process.env.NEXT_PUBLIC_AZAMPAY_APP_NAME || 'humu-tu',
    clientId: process.env.NEXT_PUBLIC_AZAMPAY_CLIENT_ID || '',
    clientSecret: process.env.AZAMPAY_CLIENT_SECRET || '',
    apiKey: process.env.AZAMPAY_API_KEY || '',
    environment: (process.env.NEXT_PUBLIC_AZAMPAY_ENV as 'sandbox' | 'production') || 'sandbox',
});

export default azamPay;
