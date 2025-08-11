import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, HydratedDocument, Types } from "mongoose";
import { User } from "./user.model";
import { otpType } from "src/commen/types/types";



@Schema({
    timestamps: true
})
export class OtpModel {
    @Prop({
        required: true,
        type: String
    })
    otp: string;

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

    @Prop({
        required: true,
        type: String,
        enum: otpType

    })
    otpType: string;
}


export const OtpModelSchema = SchemaFactory.createForClass(OtpModel);

export const OtpModelModule = MongooseModule.forFeature([{name: OtpModel.name, schema: OtpModelSchema}])

export type OtpModelType = HydratedDocument<OtpModel>& Document;
