

import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { BaseService } from "../base.service";
import { Model } from "mongoose";
import { Product, ProductType } from "../models/proudct-model";

@Injectable()



export class ProductRepository extends BaseService<ProductType> {
    constructor(@InjectModel(Product.name) private readonly ProductModel: Model<ProductType>){
        super(ProductModel);
    }
   
}