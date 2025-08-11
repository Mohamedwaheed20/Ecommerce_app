import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { BaseService } from "../base.service";
import { Model, Types } from "mongoose";
import { OtpModel, OtpModelType } from "../models/otp.mode";
import { otpType } from "src/commen/types/types";
import { hash } from "src/commen/security/hash.security";


interface IcreateotpDto
{
    userId: Types.ObjectId;
    otp: string;
    otpType: otpType;
    expiryAt: Date;
}

@Injectable()



export class OtpRepository extends BaseService<OtpModelType> {
    constructor(@InjectModel(OtpModel.name) private readonly OtpModel: Model<OtpModelType>){
        super(OtpModel);
    }
    async createotp({
        userId,
        otp,
        otpType,
        expiryAt
    }:IcreateotpDto){
        return await this.create({
            userId,
            otp:hash(otp),
            otpType,
            expiryAt:expiryAt||new Date(Date.now() + 1000 * 60 * 5)
        })
    }
   
}