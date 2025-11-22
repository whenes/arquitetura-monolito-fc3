import {Sequelize} from "sequelize-typescript";
import {ProductModel} from "../repository/product.model";
import ProductRepository from "../repository/product.repository";
import AddProductUsecase from "../usecase/add-product/add-product.usecase";
import ProductAdmFacade from "./product-adm.facade";
import ProductAdmFacadeFactory from "../factory/product-adm.facade.factory";

describe('ProductAdmFacade tests', () => {
    let sequelize: Sequelize;
    beforeEach(async () => {
        sequelize = new Sequelize({
            dialect: 'sqlite',
            logging: false,
            storage: ':memory:',
            sync: {force: true},
        })

        await sequelize.addModels([ProductModel]);
        await sequelize.sync();
    });
    afterEach(async () => {
        await sequelize.close();
    });

    it('should create a product', async () => {
        // const productRepository = new ProductRepository();
        // const addProductUsecase = new AddProductUsecase(productRepository);
        // const productAdmFacade = new ProductAdmFacade({
        //     addUsecase: addProductUsecase,
        //     stockUsecase: undefined
        // });

        const input = {
            id: '1',
            name: 'Product Adm',
            description: 'Product Adm',
            purchasePrice: 10,
            stock: 1
        };

        const productAdmFacade = ProductAdmFacadeFactory.create();

        await productAdmFacade.addProduct(input);
        const product = await ProductModel.findOne({where: {id: '1'}});

        expect(product).toBeDefined();
        expect(product.id).toBe(input.id);
        expect(product.name).toBe(input.name);
        expect(product.description).toBe(input.description);
        expect(product.purchasePrice).toBe(input.purchasePrice);
        expect(product.stock).toBe(input.stock);
    });
    it('should check product stock', async () => {
        const input = {
            id: '1',
            name: 'Product Adm',
            description: 'Product Adm',
            purchasePrice: 10,
            stock: 1
        };

        const productAdmFacade = ProductAdmFacadeFactory.create();
        await productAdmFacade.addProduct(input);

        const result = await productAdmFacade.checkStock({productId: '1'});

        expect(result.productId).toBe(input.id);
        expect(result.stock).toBe(input.stock);
    });
});