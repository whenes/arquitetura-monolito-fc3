import ProductAdmFacadeInterface, {
    AddProductFacadeInputDto,
    CheckStockFacadeInputDto,
    CheckStockFacadeOutputDto
} from "./product-adm.facade.interface";
import UsecaseInterface from "../../@shared/usecase/usecase.interface";

export interface UsecasesProps {
    addUsecase: UsecaseInterface;
    stockUsecase: UsecaseInterface;
}

export default class ProductAdmFacade implements ProductAdmFacadeInterface {
    private _addUsecase: UsecaseInterface;
    private _checkStockUsecase: UsecaseInterface;

    constructor(usecasesProps: UsecasesProps) {
        this._addUsecase = usecasesProps.addUsecase;
        this._checkStockUsecase = usecasesProps.stockUsecase;
    }

    addProduct(input: AddProductFacadeInputDto): Promise<void> {
        return this._addUsecase.execute(input);
    }
    checkStock(input: CheckStockFacadeInputDto): Promise<CheckStockFacadeOutputDto> {
        return this._checkStockUsecase.execute(input);
    }
}