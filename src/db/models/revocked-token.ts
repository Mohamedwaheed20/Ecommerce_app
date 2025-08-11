import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, HydratedDocument, Types } from "mongoose";
import { User } from "./user.model";



@Schema({
    timestamps: true
})
export class RevockedToken {
    @Prop({
        required: true,
        type: String
    })
    tokenId: string;

    @Prop({
        required: true,
        type: Types.ObjectId,
        ref: User.name
    })
    userId: string|Types.ObjectId;

    @Prop({
        required: true,
        type: Date
    })
    expiryAt: Date;
}


export const RevockedTokenSchema = SchemaFactory.createForClass(RevockedToken);

export const RevockedTokenModel = MongooseModule.forFeature([{name: RevockedToken.name, schema: RevockedTokenSchema}])

export type RevockedTokenType = HydratedDocument<RevockedToken>& Document;
