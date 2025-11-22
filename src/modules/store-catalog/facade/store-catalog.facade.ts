import {
    FindAllStoreCatalogFacadeOutputDto,
    FindStoreCatalogFacadeInputDto,
    FindStoreCatalogFacadeOutputDto,
    StoreCatalogFacadeInterface
} from "./store-catalog.facade.interface";
import {FindProductUsecase} from "../usecase/find-product/find-product.usecase";
import {FindAllProductsUsecase} from "../usecase/find-all-product/find-all-products.usecase";

export interface UsecaseProps {
    findUsecase: FindProductUsecase;
    findAllUsecase: FindAllProductsUsecase;
}

export class StoreCatalogFacade implements StoreCatalogFacadeInterface {
    private _findAllUsecase: FindAllProductsUsecase;
    private _findUsecase: FindProductUsecase;

    constructor(props: UsecaseProps) {
        this._findAllUsecase = props.findAllUsecase;
        this._findUsecase = props.findUsecase;
    }

    async find(input: FindStoreCatalogFacadeInputDto): Promise<FindStoreCatalogFacadeOutputDto> {
        return await this._findUsecase.execute(input);
    }

    async findAll(): Promise<FindAllStoreCatalogFacadeOutputDto> {
        return await this._findAllUsecase.execute();
    }
}