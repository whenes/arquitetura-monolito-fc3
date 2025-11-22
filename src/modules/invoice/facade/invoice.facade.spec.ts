import {Sequelize} from "sequelize-typescript";
import {InvoiceModel} from "../repository/invoice/invoice.model";
import {InvoiceItemModel} from "../repository/invoice-items/invoice-items.model";
import InvoiceFacadeFactory from "../factory/invoice.facade.factory";

describe('InvoiceFacade tests', () => {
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
                { id: "11", name: "item 1", price: 11 },
                { id: "22", name: "item 2", price: 22 }
            ]
        };

        const invoiceFacade = InvoiceFacadeFactory.create();

        await invoiceFacade.addInvoice(input);
        const invoice = await InvoiceModel.findOne({where: {id: '1'}});

        expect(invoice).toBeDefined();
        expect(invoice.id).toBeDefined();
    });

    it('should find an invoice', async () => {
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
        };

        const invoiceFacade = InvoiceFacadeFactory.create();
        await invoiceFacade.addInvoice(input);

        const result = await invoiceFacade.findInvoice({id: '1'});

        expect(result.id).toBe('1');
        expect(result.name).toBe(input.name);
    });
});