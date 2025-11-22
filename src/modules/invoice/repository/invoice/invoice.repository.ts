import Id from "../../../@shared/domain/value-object/id.value-object";
import {Invoice} from "../../domain/invoice/invoice.entity";
import {InvoiceModel} from "./invoice.model";
import {InvoiceGateway} from "../../gateway/invoice.gateway";
import {Column, HasMany} from "sequelize-typescript";
import {InvoiceItemModel} from "../invoice-items/invoice-items.model";
import {InvoiceItems} from "../../domain/invoice-items/invoice-items.entity";

export class InvoiceRepository implements InvoiceGateway {
    async findById(id: string): Promise<Invoice> {
        const invoice = await InvoiceModel.findOne({
            where: { id: id },
            include: [InvoiceItemModel]
        });

        if (!invoice) {
            throw new Error(`Invoice not found. ID: ${id}`);
        }

        return new Invoice({
            id: invoice.id,
            name: invoice.name,
            city: invoice.city,
            street: invoice.street,
            zipcode: invoice.zipCode,
            complement: invoice.complement,
            addressNumber: invoice.addressNumber,
            state: invoice.state,
            document: invoice.document,
            items: invoice.items,
        });
    }

    async add(input: Invoice): Promise<void> {
        await InvoiceModel.create({
            id: input.id.id,
            name: input.name,
            document: input.document,
            street: input.address.street,
            addressNumber: input.address.addressNumber,
            complement: input.address.complement,
            city: input.address.city,
            state: input.address.state,
            zipCode: input.address.zipCode,
            createdAt: input.createdAt,
            updatedAt: input.updatedAt,
        });

        for (const item of input.items) {
            await InvoiceItemModel.create({
                id: item.id.id,
                name: item.name,
                price: item.price,
                invoiceId: input.id.id,
                createdAt: input.createdAt,
                updatedAt: input.updatedAt,
            });
        }
    }
}