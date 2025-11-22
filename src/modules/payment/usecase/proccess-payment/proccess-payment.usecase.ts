import UsecaseInterface from "../../../@shared/usecase/usecase.interface";
import {ProccessPaymentInputDto, ProccessPaymentOutputDto} from "./proccess-payment.dto";
import {PaymentGateway} from "../../gateway/payment.gateway";
import {Transaction} from "../../domain/transaction";

export class ProccessPaymentUsecase implements UsecaseInterface {
    constructor(
       private readonly _transactionRepository: PaymentGateway
    ) {}

    async execute(input: ProccessPaymentInputDto): Promise<ProccessPaymentOutputDto> {
        const transaction = new Transaction({
            amount: input.amount,
            orderId: input.orderId,
        });
        transaction.proccess();
        const persistTransaction = await this._transactionRepository.save(transaction);
        return {
            transactionId: persistTransaction.id.id,
            orderId: persistTransaction.orderId,
            amount: persistTransaction.amount,
            status: persistTransaction.status,
            createdAt: persistTransaction.createdAt,
            updatedAt: persistTransaction.updatedAt,
        }
    }
}