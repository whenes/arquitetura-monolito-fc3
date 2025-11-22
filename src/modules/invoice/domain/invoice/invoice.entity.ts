import BaseEntity from "../../../@shared/domain/entity/base.entity";
import AggregateRoot from "../../../@shared/domain/entity/aggregate-root.interface";
import Id from "../../../@shared/domain/value-object/id.value-object";
import {Address} from "../../../@shared/domain/value-object/address.value-object";
import {InvoiceItems} from "../invoice-items/invoice-items.entity";
import {string} from "yup";

type InvoiceProps = {
    id: string;
    name: string;
    document: string;
    street: string;
    addressNumber: string;
    complement: string;
    city: string;
    state: string;
    zipcode: string;
    items: {
        id: string;
        name: string;
        price: number;
    }[];
}

export class Invoice extends BaseEntity implements AggregateRoot {
    private _name: string;
    private _document: string;
    private _address: Address;
    private _items: InvoiceItems[];

    constructor(props: InvoiceProps) {
        super(new Id(props.id));
        this._name = props.name;
        this._document = props.document;
        this._items = this._mapPropsItemsToInvoiceItems(props);
        this._address = new Address({
            street: props.street,
            addressNumber: props.addressNumber,
            complement: props.complement,
            state: props.state,
            zipCode: props.zipcode,
            city: props.city,
        });
    }

    private _mapPropsItemsToInvoiceItems(props: InvoiceProps): InvoiceItems[] {
        const items = props.items || [];
        return items.map(item => new InvoiceItems({
            id: item.id,
            name: item.name,
            price: item.price,
        }));
    }

    get name(): string {
        return this._name;
    }

    get document(): string {
        return this._document;
    }

    get address(): Address {
        return this._address;
    }

    get items(): InvoiceItems[] {
        return this._items;
    }
}