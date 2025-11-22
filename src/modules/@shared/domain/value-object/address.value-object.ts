import ValueObject from "./value-object.interface";

type AddressProps = {
    street: string;
    addressNumber: string;
    complement: string;
    city: string;
    state: string;
    zipCode: string;
}

export class Address implements ValueObject {
    private _street: string;
    private _addressNumber: string;
    private _complement: string;
    private _city: string;
    private _state: string;
    private _zipCode: string;

    constructor(props: AddressProps) {
        this._validate(props);
        this._city = props.city;
        this._street = props.street;
        this._addressNumber = props.addressNumber;
        this._complement = props.complement;
        this._state = props.state;
        this._zipCode = props.zipCode;
    }

    private _validate(props: AddressProps): void {
        if (!props.street) throw new Error("Street is required");
        if (!props.city) throw new Error("City is required");
        if (!props.state) throw new Error("State is required");
        if (!props.zipCode) throw new Error("Zip Code is required");
        if (!props.complement) throw new Error("Complement is required");
        if (!props.addressNumber) throw new Error("Address number is required");
    }

    get street(): string {
        return this._street;
    }

    get addressNumber(): string {
        return this._addressNumber;
    }

    get complement(): string {
        return this._complement;
    }

    get city(): string {
        return this._city;
    }

    get state(): string {
        return this._state;
    }

    get zipCode(): string {
        return this._zipCode;
    }
}