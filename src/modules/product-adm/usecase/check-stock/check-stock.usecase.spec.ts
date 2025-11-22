import Product from "../../domain/product.entity";
import {CheckStockUsecase} from "./check-stock.usecase";
import Id from "../../../@shared/domain/value-object/id.value-object";

describe('CheckStock Usecase unit tests', () => {
    const product = new Product({
        id: new Id('1'),
        name: 'Product 1',
        description: 'Product 1',
        purchasePrice: 5,
        stock: 10
    });
    const MockRepository = () => {
        return {
            add: jest.fn(),
            find: jest.fn().mockReturnValue(Promise.resolve(product))
        }
    }

    it('should get stock of a product', async () => {
        const productRepository = MockRepository();
        const checkStockUsecase = new CheckStockUsecase(productRepository);
        const input = {
            productId: '1'
        }
        const result = await checkStockUsecase.execute(input);

        expect(productRepository.find).toHaveBeenCalled();
        expect(result.productId).toEqual('1');
        expect(result.stock).toEqual(10);
    });
});