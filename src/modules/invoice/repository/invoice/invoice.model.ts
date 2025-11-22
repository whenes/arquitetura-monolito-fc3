import {
    Table,
    Model,
    Column,
    HasMany,
} from "sequelize-typescript";
import { InvoiceItemModel } from "../invoice-items/invoice-items.model";

@Table({
    tableName: "invoices",
    timestamps: false,
})
export class InvoiceModel extends Model {
    @Column({ primaryKey: true })
    id: string;
    @Column({ allowNull: false })
    name: string;
    @Column({ allowNull: false })
    document: string;
    @Column({ allowNull: false })
    street: string;
    @Column({ allowNull: false, field: "address_number" })
    addressNumber: string;
    @Column({ allowNull: true })
    complement: string;
    @Column({ allowNull: false })
    city: string;
    @Column({ allowNull: false })
    state: string;
    @Column({ allowNull: false, field: "zip_code" })
    zipCode: string;
    @HasMany(() => InvoiceItemModel)
    items: InvoiceItemModel[];
    @Column({allowNull: false})
    createdAt: Date;
    @Column({allowNull: false})
    updatedAt: Date;
}
