import {AddInvoiceUsecase} from "../usecase/add-invoice/add-invoice.usecase";
import {InvoiceRepository} from "../repository/invoice/invoice.repository";
import {FindInvoiceUsecase} from "../usecase/find-invoice/find-invoice.usecase";
import InvoiceFacade from "../facade/invoice.facade";

export default class InvoiceFacadeFactory {
    static create() {
        const invoiceRepository = new InvoiceRepository();
        const addInvoiceUsecase = new AddInvoiceUsecase(invoiceRepository);
        const findInvoiceUsecase = new FindInvoiceUsecase(invoiceRepository);
        const invoiceFacade = new InvoiceFacade({
            addUsecase: addInvoiceUsecase,
            findUsecase: findInvoiceUsecase
        });
        return invoiceFacade;
    }
}