import {FindProductInputDto, FindProductOutputDto} from "./find-product.dto";
import {ProductGateway} from "../../gateway/product.gateway";

export class FindProductUsecase {
    constructor(private readonly _repository: ProductGateway) {}

    async execute(input: FindProductInputDto): Promise<FindProductOutputDto> {
        const product = await this._repository.find(input.id);

        return {
            id: product.id.id,
            name: product.name,
            description: product.description,
            salesPrice: product.salesPrice
        }
    }
}