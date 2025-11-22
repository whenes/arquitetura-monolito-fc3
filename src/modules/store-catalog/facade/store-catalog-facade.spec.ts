import {Sequelize} from "sequelize-typescript";
import {ProductModel} from "../repository/product.model";
import {StoreCatalogFacadeFactory} from "../factory/facade.factory";

describe('StoreCatalogFacade unit tests', () => {
    let sequelize: Sequelize;

    beforeEach(async () => {
        sequelize = new Sequelize({
            dialect: 'sqlite',
            logging: false,
            storage: ':memory:',
            sync: { force: true }
        });

        await sequelize.addModels([ProductModel]);
        await sequelize.sync();
    });

    afterEach(async () => {
        await sequelize.close();
    });

    it('should find a product', async () => {
        const facade = StoreCatalogFacadeFactory.create();
        await ProductModel.create({
           id: '1',
           name: 'Test',
           description: 'Test description',
           salesPrice: 100,
        }) ;

        const result = await facade.find({ id: '1'});

        expect(result.id).toBe('1');
        expect(result.name).toBe('Test');
        expect(result.description).toBe('Test description');
        expect(result.salesPrice).toBe(100);
    });

    it('should find all products', async () => {
        const facade = StoreCatalogFacadeFactory.create();
        await ProductModel.create({
            id: '1',
            name: 'Test',
            description: 'Test description',
            salesPrice: 100,
        }) ;
        await ProductModel.create({
            id: '2',
            name: 'Test 2',
            description: 'Test description 2',
            salesPrice: 200,
        })

        const result = await facade.findAll();

        expect(result.products.length).toBe(2);
        expect(result.products[0].id).toBe('1');
        expect(result.products[0].name).toBe('Test');
        expect(result.products[0].description).toBe('Test description');
        expect(result.products[0].salesPrice).toBe(100);
        expect(result.products[1].id).toBe('2');
        expect(result.products[1].name).toBe('Test 2');
        expect(result.products[1].description).toBe('Test description 2');
        expect(result.products[1].salesPrice).toBe(200);
    });
});