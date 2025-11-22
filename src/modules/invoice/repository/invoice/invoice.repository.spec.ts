import {Sequelize} from "sequelize-typescript";
import {InvoiceModel} from "./invoice.model";
import {InvoiceRepository} from "./invoice.repository";
import {Invoice} from "../../domain/invoice/invoice.entity";
import {InvoiceItemModel} from "../invoice-items/invoice-items.model";

describe('InvoiceRepository test', () => {
    let sequelize: Sequelize;
    beforeEach(async () => {
        sequelize = new Sequelize({
            dialect: 'sqlite',
            logging: false,
            storage: ':memory:',
            sync: {force: true},
        })

        await sequelize.addModels([InvoiceModel, InvoiceItemModel]);
        await sequelize.sync();
    });
    afterEach(async () => {
        await sequelize.close();
    });

    it('should create an invoice', async () => {
        const repository: InvoiceRepository = new InvoiceRepository();
        const props= {
            id: "1",
            name: "Name test",
            document: "123123123",
            street: "street test",
            addressNumber: "321321231",
            complement: "complement test",
            city: "city test",
            state: "state test",
            zipcode: "7918273918237",
            items: [
                {
                    id: "111",
                    name: "item 1",
                    price: 111,
                },
                {
                    id: "222",
                    name: "item 2",
                    price: 222,
                }
            ]
        };
        const invoice = new Invoice(props);
        const result = await repository.add(invoice);

        const invoiceDb = await repository.findById("1");
        expect(invoiceDb.id.id).toEqual(props.id);
        expect(invoiceDb.name).toEqual(props.name);
        expect(invoiceDb.items.length).toEqual(2);
    });

    it('should find an invoice', async () => {
        const repository: InvoiceRepository = new InvoiceRepository();
        const props= {
            id: "1",
            name: "Name test",
            document: "123123123",
            street: "street test",
            addressNumber: "321321231",
            complement: "complement test",
            city: "city test",
            state: "state test",
            zipcode: "7918273918237",
            items: [
                {
                    id: "111",
                    name: "item 1",
                    price: 111,
                },
                {
                    id: "222",
                    name: "item 2",
                    price: 222,
                }
            ]
        };
        await repository.add(new Invoice(props));

        const result = await repository.findById("1");

        expect(result.id.id).toEqual(props.id);
    })
});