

import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { BaseService } from "../base.service";
import { Model } from "mongoose";
import { RevockedToken, RevockedTokenType } from "../models/revocked-token";

@Injectable()



export class RevokedTokenRepository extends BaseService<RevockedTokenType> {
    constructor(@InjectModel(RevockedToken.name) private readonly RevokedTokenModel: Model<RevockedTokenType>){
        super(RevokedTokenModel);
    }
   
}