import {PaymentFacadeInterface} from "../facade/facade.interface";
import {TransactionRepository} from "../repository/transaction.repository";
import {ProccessPaymentUsecase} from "../usecase/proccess-payment/proccess-payment.usecase";
import {PaymentFacade} from "../facade/payment.facade";

export class PaymentFacadeFactory {
    static create(): PaymentFacadeInterface {
        const repository = new TransactionRepository();
        const usecase = new ProccessPaymentUsecase(repository);
        const facade = new PaymentFacade(usecase);
        return facade;
    }
}