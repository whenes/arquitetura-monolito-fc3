import {FindInvoiceUsecase} from "./find-invoice.usecase";

const MockRepository = () => ({
    add: jest.fn(),
    findById: jest.fn().mockResolvedValue({
        id: {id: "111"},
        name: "test 1",
        document: "document 1",
        address: {
            street: "street 1",
            number: "number 1",
            complement: "complement 1",
            city: "city 1",
            state: "state 1",
            zipCode: "zipCode 1",
        },
        items: [
            { id: "11", name: "item 1", price: 11 },
            { id: "22", name: "item 2", price: 22 },
        ],
        total: 33
    }),
});

describe("FindInvoiceUsecase unit test", () => {
    it("should find an invoice", async () => {
        const invoiceRepository = MockRepository();
        const usecase = new FindInvoiceUsecase(invoiceRepository);
        const input = { id: "111" };

        const result = await usecase.execute(input);

        expect(invoiceRepository.findById).toHaveBeenCalled();
        expect(result.id).toBe("111");
        expect(result.name).toBe("test 1");
        expect(result.items.length).toBe(2);
        expect(result.total).toBe(33);
    });
});
