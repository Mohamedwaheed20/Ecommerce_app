import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, HydratedDocument, Types } from "mongoose";
import { User } from "./user.model";
import slugify from "slugify";
import { Category } from "./category.model";


@Schema({timestamps:true})
export class SubCategory {
    @Prop({
        required:true,
        type:String
    })
    name: string;

    @Prop({
        required:true,
        type:String,
        default:function(){
            return slugify(this.name)
        },
        unique:true,
        index:{name:"slug unique"}

    })
    slug: string;

    @Prop({
        type: Object
    })
    image: string;

    @Prop({
        type: Types.ObjectId,
        ref: User.name
    })
    addedBy: string|Types.ObjectId;

    @Prop({
        type: Types.ObjectId,
        ref: Category.name
    })
    categoryId: string|Types.ObjectId;


    
}

export const SubCategorySchema = SchemaFactory.createForClass(SubCategory);

export const SubCategoryModule = MongooseModule.forFeature([{name: SubCategory.name, schema: SubCategorySchema}])

export type SubCategoryType = HydratedDocument<SubCategory>& Document;
