import {PaymentFacadeInputDto, PaymentFacadeInterface, PaymentFacadeOutputDto} from "./facade.interface";
import UsecaseInterface from "../../@shared/usecase/usecase.interface";

export class PaymentFacade implements PaymentFacadeInterface {
    constructor(private readonly _proccessPaymentUsecase: UsecaseInterface) {}

    proccess(input: PaymentFacadeInputDto): Promise<PaymentFacadeOutputDto> {
        return this._proccessPaymentUsecase.execute(input);
    }
}