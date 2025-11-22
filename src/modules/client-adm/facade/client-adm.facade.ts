import {
    AddClientFacadeInputDto,
    ClientAdmFacadeInterface,
    FindClientFacadeInputDto, FindClientFacadeOutputDto
} from "./client-adm.facade.interface";
import UsecaseInterface from "../../@shared/usecase/usecase.interface";

export interface UsecaseProps {
    findUsecase: UsecaseInterface;
    addUsecase: UsecaseInterface;
}

export class ClientAdmFacade implements ClientAdmFacadeInterface {
    private _findUseCase: UsecaseInterface;
    private _addUsecase: UsecaseInterface;

    constructor(usecaseProps: UsecaseProps) {
        this._addUsecase = usecaseProps.addUsecase;
        this._findUseCase = usecaseProps.findUsecase;
    }

    async add(input: AddClientFacadeInputDto): Promise<void> {
        return await this._addUsecase.execute(input);
    }

    async find(input: FindClientFacadeInputDto): Promise<FindClientFacadeOutputDto> {
        return await this._findUseCase.execute(input);
    }
}