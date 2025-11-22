import {ClientGateway} from "../../gateway/client.gateway";
import {Client} from "../../domain/client.entity";
import {FindClientInputDto, FindClientOutputDto} from "./find-client.usecase.dto";

export class FindClientUsecase {
    private _clientRepository: ClientGateway;

    constructor(clientRepository: ClientGateway) {
        this._clientRepository = clientRepository;
    }

    async execute(input: FindClientInputDto): Promise<FindClientOutputDto> {
        const result = await this._clientRepository.find(input.id);

        return {
            id: result.id.id,
            address: result.address,
            name: result.name,
            email: result.email,
            createdAt: result.createdAt,
            updatedAt: result.updatedAt,
        };
    }
}