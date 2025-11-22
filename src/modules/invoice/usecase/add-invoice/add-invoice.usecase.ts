import {InvoiceRepository} from "../../repository/invoice/invoice.repository";
import {InvoiceGateway} from "../../gateway/invoice.gateway";
import {Invoice} from "../../domain/invoice/invoice.entity";
import {GenerateInvoiceUseCaseInputDto, GenerateInvoiceUseCaseOutputDto} from "./add-invoice.dto";
import Id from "../../../@shared/domain/value-object/id.value-object";

export class AddInvoiceUsecase {
    private readonly _invoiceRepository: InvoiceRepository;
    constructor(invoiceRepository: InvoiceGateway) {
        this._invoiceRepository = invoiceRepository;
    }

    async execute(input: GenerateInvoiceUseCaseInputDto): Promise<GenerateInvoiceUseCaseOutputDto> {
        const newId = input.id ? new Id(input.id).id : new Id().id;
        const props = {
            id: newId,
            name: input.name,
            document: input.document,
            street: input.street,
            addressNumber: input.number,
            complement: input.complement,
            city: input.city,
            state: input.state,
            zipcode: input.zipCode,
            items: input.items,
        };

        const invoice: Invoice = new Invoice(props);

        await this._invoiceRepository.add(invoice);

        const total = invoice.items.reduce((total, item) => total + item.price, 0);

        return {
            id: invoice.id.id,
            name: invoice.name,
            city: invoice.address.city,
            state: invoice.address.state,
            zipCode: invoice.address.zipCode,
            complement: invoice.address.complement,
            document: invoice.document,
            street: invoice.address.street,
            number: invoice.address.addressNumber,
            total,
            items: invoice.items.map(i => ({
                id: i.id.id,
                name: i.name,
                price: i.price,
            })),
        };
    }
}
