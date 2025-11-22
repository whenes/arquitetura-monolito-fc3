import {ProductRepository} from "../repository/product.repository";
import {FindProductUsecase} from "../usecase/find-product/find-product.usecase";
import {FindAllProductsUsecase} from "../usecase/find-all-product/find-all-products.usecase";
import {StoreCatalogFacade} from "../facade/store-catalog.facade";

export class StoreCatalogFacadeFactory {
    static create(): StoreCatalogFacade {
        const productRepository = new ProductRepository();
        const findUsecase = new FindProductUsecase(productRepository);
        const findAllUsecase = new FindAllProductsUsecase(productRepository);

        const facade = new StoreCatalogFacade({
            findUsecase: findUsecase,
            findAllUsecase: findAllUsecase,
        });

        return facade;
    }
}