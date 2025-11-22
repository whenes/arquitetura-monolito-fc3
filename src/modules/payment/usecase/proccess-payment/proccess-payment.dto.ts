export interface ProccessPaymentInputDto {
    orderId: string;
    amount: number;
}

export interface ProccessPaymentOutputDto {
    transactionId: string;
    orderId: string;
    amount: number;
    status: string;
    createdAt: Date;
    updatedAt: Date;
}
