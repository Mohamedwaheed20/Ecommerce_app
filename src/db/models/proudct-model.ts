import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, HydratedDocument, Types } from "mongoose";
import { type } from "os";
import slugify from "slugify";
import { User } from "./user.model";
import { Category } from "./category.model";


@Schema({timestamps:true})
export class Product {
    @Prop({
        required:true,
        type:String
    })
    title: string;
  @Prop({
    required:true,
    type:String,
    default:function(){
        return slugify(this.title)

    },
    unique:true,
    index:{name:"slug unique"}
  })
  slug: string;

  @Prop({
    required:true,
    type:String
  })
  description: string;

  @Prop({
    type:[{secure_url:{type: String, required:true}, public_id: {type: String, required:true}}],
  })
  image: {secure_url: string, public_id: string}[];
  
  @Prop({
    type: Types.ObjectId,
    required:true
  })
  folderid: string;


  @Prop({
    type: Types.ObjectId,
    ref: User.name
  })
  addedBy: string|Types.ObjectId;

  @Prop({
    type: Types.ObjectId,
    ref: User.name
  })
  updatedBy: string|Types.ObjectId;

  @Prop({
    type: Types.ObjectId,
    ref: Category.name
  })
  categoryid: string|Types.ObjectId;


  @Prop({
    required:true,
    type:Number
  })
  basePrice: number;
  @Prop({
    required:true,
    type:Number
  })
  discount: number;
  @Prop({
    default:function(){
        return this.basePrice - (this.basePrice * this.discount||0/ 100)
    },
    type:Number
  })
  finalPrice: number;

  @Prop({
    required:true,
    type:Number
  })
  stock: number;


  @Prop({
    type:Number
  })
  overallRating: number;
}

export const ProductSchema = SchemaFactory.createForClass(Product);

export const ProductModel = MongooseModule.forFeature([{name: Product.name, schema: ProductSchema}])

export type ProductType = HydratedDocument<Product>& Document;
