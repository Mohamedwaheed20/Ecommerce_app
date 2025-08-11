import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { User } from "./user.model";
import { Product } from "./proudct-model";
import { string } from "zod";


@Schema({
    timestamps: true
})
export class Cart {

    @Prop({type: Types.ObjectId, ref: User.name, required: true})
    userId: string|Types.ObjectId;

    @Prop({
        type: [{
            proudctId: {type: Types.ObjectId, ref: Product.name, required: true},
            quantity: {type: Number, default: 1},
            finalPrice: {type: Number, required: true},
            
        }],
    })
    proudcts: {
        proudctId: Types.ObjectId 
    quantity: number;
    finalPrice: number;}[]

    @Prop({type: Number})
    subTotal: number;

    
}
const CartSchema = SchemaFactory.createForClass(Cart);
CartSchema.pre('save', async function () {
    this.subTotal = this.proudcts.reduce((total, proudct) => total + (proudct.quantity * proudct.finalPrice), 0);
})
export const CartModel = MongooseModule.forFeature([{name: Cart.name, schema: CartSchema}])

export type CartDocument = Cart & Document;
