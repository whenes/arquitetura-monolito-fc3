import {ClientGateway} from "../../gateway/client.gateway";
import {AddClientInputDto, AddClientOutputDto} from "./add-client.usecase.dto";
import {Client} from "../../domain/client.entity";
import Id from "../../../@shared/domain/value-object/id.value-object";

export class AddClientUsecase {
    private _clientRepository: ClientGateway;

    constructor(clientRepository: ClientGateway) {
        this._clientRepository = clientRepository;
    }

    async execute(input: AddClientInputDto): Promise<AddClientOutputDto> {
        const props = {
            id: new Id(input.id),
            name: input.name,
            email: input.email,
            address: input.address,
        };

        const client = new Client(props);
        await this._clientRepository.add(client);

        return {
            id: client.id.id,
            address: client.address,
            name: client.name,
            email: client.email,
            createdAt: client.createdAt,
            updatedAt: client.updatedAt,
        };
    }
}