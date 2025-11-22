import {Invoice} from "../domain/invoice/invoice.entity";

export interface InvoiceGateway {
    findById(id: string): Promise<Invoice>;
    add(input: Invoice): Promise<void>;
}