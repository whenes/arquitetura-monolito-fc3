import UsecaseInterface from "../../../@shared/usecase/usecase.interface";
import {ProductGateway} from "../../gateway/product.gateway";
import {Product} from "../../domain/product.entity";

export class FindAllProductsUsecase implements UsecaseInterface {
    constructor(private readonly _productRepository: ProductGateway) {}

    async execute(): Promise<any> {
        const products = await this._productRepository.findAll();
        return {
            products: products.map((product: Product) => ({
                id: product.id.id,
                name: product.name,
                description: product.description,
                salesPrice: product.salesPrice
            })),
        }
    }
}