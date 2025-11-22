import {AddInvoiceUsecase} from "./add-invoice.usecase";

const MockRepository = () => {
    return {
        add: jest.fn(),
        findById: jest.fn(),
    }
}

describe("AddInvoice usecase unit test", () => {
    it("should add an invoice", async () => {
        const invoiceRepository = MockRepository();
        const usecase = new AddInvoiceUsecase(invoiceRepository);
        const input = {
            id: '1',
            name: "test 1",
            document: "document 1",
            street: "street 1",
            number: "number 1",
            complement: "complement 1",
            city: "city 1",
            state: "state 1",
            zipCode: "zipCode 1",
            items: [
                {
                    id: "11",
                    name: "item 1",
                    price: 11,
                },
                {
                    id: "22",
                    name: "item 2",
                    price: 22,
                }
            ]
        }
        const result = await usecase.execute(input);

        expect(invoiceRepository.add).toHaveBeenCalled();
        expect(result.id).toBeDefined();
    });
});