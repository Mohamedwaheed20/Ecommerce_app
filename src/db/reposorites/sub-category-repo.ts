import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { BaseService } from "../base.service";
import { Model } from "mongoose";
import { SubCategory, SubCategoryType } from "../models/sub.category";

@Injectable()



export class SubCategoryRepository extends BaseService<SubCategoryType> {
    constructor(@InjectModel(SubCategory.name) private readonly SubCategoryModel: Model<SubCategoryType>){
        super(SubCategoryModel);
    }
   
}