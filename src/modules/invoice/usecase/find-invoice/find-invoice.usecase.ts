import {InvoiceGateway} from "../../gateway/invoice.gateway";
import {FindInvoiceUseCaseInputDTO, FindInvoiceUseCaseOutputDTO} from "./find-invoice.dto";

export class FindInvoiceUsecase {
    private readonly _invoiceRepository: InvoiceGateway;
    constructor(invoiceRepository: InvoiceGateway) {
        this._invoiceRepository = invoiceRepository;
    }

    async execute(input: FindInvoiceUseCaseInputDTO): Promise<FindInvoiceUseCaseOutputDTO> {
        const result = await this._invoiceRepository.findById(input.id);
        const total = result.items.reduce((total, item) => total + item.price, 0);

        return {
            id: result.id.id,
            name: result.name,
            address: {
                city: result.address.city,
                state: result.address.state,
                zipCode: result.address.zipCode,
                street: result.address.street,
                complement: result.address.complement,
                number: result.address.addressNumber
            },
            document: result.document,
            createdAt: result.createdAt,
            total,
            items: result.items.map(i => ({
            id: i.id.id,
            name: i.name,
            price: i.price,
        })),
        };
    }
}