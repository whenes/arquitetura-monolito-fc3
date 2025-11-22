import { Table, Model, Column, ForeignKey, BelongsTo } from "sequelize-typescript";
import { InvoiceModel } from "../invoice/invoice.model";

@Table({
    tableName: "invoice_items",
    timestamps: false,
})
export class InvoiceItemModel extends Model {
    @Column({ primaryKey: true })
    id: string;
    @Column({ allowNull: false })
    name: string;
    @Column({ allowNull: false })
    price: number;
    @ForeignKey(() => InvoiceModel)
    @Column({ allowNull: false, field: "invoice_id" })
    invoiceId: string;
    @BelongsTo(() => InvoiceModel)
    invoice: InvoiceModel;
    @Column({allowNull: false})
    createdAt: Date;
    @Column({allowNull: false})
    updatedAt: Date;
}