import {Sequelize} from "sequelize-typescript";
import {ClientModel} from "../repository/client.model";
import {ClientRepository} from "../repository/client.repository";
import {AddClientUsecase} from "../usecase/add-client/add-client.usecase";
import {ClientAdmFacade} from "./client-adm.facade";
import {FindClientUsecase} from "../usecase/find-client/find-client.usecase";
import {ClientAdmFacadeFactory} from "../factory/client-adm.facade.factory";


describe('ClientAdmFacade tests', () => {
    let sequelize: Sequelize;
    beforeEach(async () => {
        sequelize = new Sequelize({
            dialect: 'sqlite',
            logging: false,
            storage: ':memory:',
            sync: {force: true},
        })

        await sequelize.addModels([ClientModel]);
        await sequelize.sync();
    });
    afterEach(async () => {
        await sequelize.close();
    });

    it('should create a client', async () => {
        const repository = new ClientRepository();
        const addusecase = new AddClientUsecase(repository);
        const facade = new ClientAdmFacade({
            addUsecase: addusecase,
            findUsecase: undefined,
        });

        const input = {
            id: '1',
            name: 'John Doe',
            email: 'email@1.com',
            address: 'Address 1',
        };

        await facade.add(input);

        const client = await ClientModel.findOne({ where: { id: '1' } });

        expect(client).toBeDefined();
        expect(client.name).toBe(input.name);
        expect(client.email).toBe(input.email);
        expect(client.address).toBe(input.address);
    });

    it('should find a client', async () => {
        // const repository = new ClientRepository();
        // const findusecase = new FindClientUsecase(repository);
        // const addusecase = new AddClientUsecase(repository);
        // const facade = new ClientAdmFacade({
        //     addUsecase: addusecase,
        //     findUsecase: findusecase,
        // });

        const facade = ClientAdmFacadeFactory.create();

        const input = {
            id: '2',
            name: 'John Doe',
            email: 'email@2.com',
            address: 'Address 2',
        };

        await facade.add(input);

        const clientDb = await facade.find({ id: input.id });

        expect(clientDb).toBeDefined();
        expect(clientDb.id).toBe(input.id);
        expect(clientDb.name).toBe(input.name);
        expect(clientDb.email).toBe(input.email);
        expect(clientDb.address).toBe(input.address);
    });
});