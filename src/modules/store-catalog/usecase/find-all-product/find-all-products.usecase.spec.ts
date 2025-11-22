import Id from "../../../@shared/domain/value-object/id.value-object";
import {Product} from "../../domain/product.entity";
import {FindAllProductsUsecase} from "./find-all-products.usecase";

const product = new Product({
    id: new Id('1'),
    name: 'Test Product 1',
    description: 'Test Product 1',
    salesPrice: 100,
});

const product2 = new Product({
    id: new Id('2'),
    name: 'Test Product 2',
    description: 'Test Product 2',
    salesPrice: 10,
});

const MockRepository = () => {
    return {
        find: jest.fn(),
        findAll: jest.fn().mockReturnValue([product, product2]),
    }
}

describe('FindAllProductsUsecase unit tests', () => {
    it('should find all products', async () => {
        const productRepository = MockRepository();
        const usecase = new FindAllProductsUsecase(productRepository);

        const result = await usecase.execute();

        expect(productRepository.findAll).toHaveBeenCalled();
        expect(result.products.length).toBe(2);
        expect(result.products[0].id).toBe('1');
        expect(result.products[0].name).toBe('Test Product 1');
        expect(result.products[0].description).toBe('Test Product 1');
        expect(result.products[0].salesPrice).toBe(100);
        expect(result.products[1].id).toBe('2');
        expect(result.products[1].name).toBe('Test Product 2');
        expect(result.products[1].description).toBe('Test Product 2');
        expect(result.products[1].salesPrice).toBe(10);
    });
});