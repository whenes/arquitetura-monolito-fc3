import BaseEntity from "../../../@shared/domain/entity/base.entity";
import AggregateRoot from "../../../@shared/domain/entity/aggregate-root.interface";
import Id from "../../../@shared/domain/value-object/id.value-object";

type InvoiceItemsPros = {
    id?: string;
    name: string;
    price: number;
}

export class InvoiceItems extends BaseEntity implements AggregateRoot {
    private _name: string;
    private _price: number;

    constructor(props: InvoiceItemsPros) {
        super(new Id(props.id));
        this._name = props.name;
        this._price = props.price;
        this._validate();
    }

    private _validate(): void {
        if (!this._name) throw new Error("Name is required");
        if (!this._price) throw new Error("Price is required");
    }

    get name(): string {
        return this._name;
    }

    get price(): number {
        return this._price;
    }
}