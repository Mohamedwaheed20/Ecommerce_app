import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { BaseService } from "../base.service";
import { User, UserModelType } from "../models/user.model";
import { Model } from "mongoose";

@Injectable()



export class UserRepository extends BaseService<UserModelType> {
    constructor(@InjectModel(User.name) private readonly UserModel: Model<UserModelType>){
        super(UserModel);
    }
    async findByEmail(email: string): Promise<UserModelType | null> {
        return this.UserModel.findOne({ email });
    }
}