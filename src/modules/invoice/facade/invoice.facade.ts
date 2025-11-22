
import UsecaseInterface from "../../@shared/usecase/usecase.interface";
import InvoiceFacadeInterface, {
    AddInvoiceFacadeInputDto,
    AddInvoiceFacadeOutputDto, FindInvoiceFacadeInputDto,
    FindInvoiceFacadeOutputDto
} from "./invoice.facade.interface";

export interface UsecasesProps {
    addUsecase: UsecaseInterface;
    findUsecase: UsecaseInterface;
}

export default class InvoiceFacade implements InvoiceFacadeInterface {
    private _addUsecase: UsecaseInterface;
    private _findUsecase: UsecaseInterface;

    constructor(usecasesProps: UsecasesProps) {
        this._addUsecase = usecasesProps.addUsecase;
        this._findUsecase = usecasesProps.findUsecase;
    }

    addInvoice(input: AddInvoiceFacadeInputDto): Promise<AddInvoiceFacadeOutputDto> {
        return this._addUsecase.execute(input);
    }
    findInvoice(input: FindInvoiceFacadeInputDto): Promise<FindInvoiceFacadeOutputDto> {
        return this._findUsecase.execute(input);
    }
}