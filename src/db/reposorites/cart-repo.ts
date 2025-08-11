

import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { BaseService } from "../base.service";
import { Model } from "mongoose";
import { Cart, CartDocument } from "../models/cart-model";

@Injectable()



export class CartRepository extends BaseService<CartDocument> {
    constructor(@InjectModel(Cart.name) private readonly CartModel: Model<CartDocument>){
        super(CartModel);
    }
   
}