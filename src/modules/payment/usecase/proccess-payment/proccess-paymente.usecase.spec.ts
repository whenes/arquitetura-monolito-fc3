import {Transaction} from "../../domain/transaction";
import Id from "../../../@shared/domain/value-object/id.value-object";
import {ProccessPaymentUsecase} from "./proccess-payment.usecase";

const transaction = new Transaction({
    id: new Id("1"),
    amount: 100,
    orderId: "1",
    status: "approved",
});
const transactionDeclined = new Transaction({
    id: new Id("1"),
    amount: 99,
    orderId: "1",
    status: "declined",
});

const MockRepository = () => {
    return {
        save: jest.fn().mockResolvedValue(Promise.resolve(transaction)),
    }
}
const MockRepositoryDeclined = () => {
    return {
        save: jest.fn().mockResolvedValue(Promise.resolve(transactionDeclined)),
    }
}

describe('ProccessPaymentUsecase unit tests', () => {

    it('should approve a transaction', async () => {
        const paymentRepository = MockRepository();
        const usecase = new ProccessPaymentUsecase(paymentRepository);
        const input = {
            orderId: "1",
            amount: 100,
        };

        const result = await usecase.execute(input);

        expect(result.transactionId).toBe(transaction.id.id);
        expect(paymentRepository.save).toHaveBeenCalled();
        expect(result.status).toBe("approved");
        expect(result.amount).toBe(100);
        expect(result.orderId).toBe("1");
        expect(result.createdAt).toStrictEqual(transaction.createdAt);
        expect(result.updatedAt).toStrictEqual(transaction.updatedAt);
    });

    it('should decline a transaction', async () => {
        const paymentRepository = MockRepositoryDeclined();
        const usecase = new ProccessPaymentUsecase(paymentRepository);
        const input = {
            orderId: "1",
            amount: 99,
        };
        const result = await usecase.execute(input);

        expect(result.transactionId).toBe(transactionDeclined.id.id);
        expect(paymentRepository.save).toHaveBeenCalled();
        expect(result.status).toBe("declined");
        expect(result.amount).toBe(99);
        expect(result.orderId).toBe("1");
        expect(result.createdAt).toStrictEqual(transactionDeclined.createdAt);
        expect(result.updatedAt).toStrictEqual(transactionDeclined.updatedAt);
    });
})