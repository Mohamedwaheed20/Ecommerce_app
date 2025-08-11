import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, HydratedDocument, Types } from "mongoose";
import { User } from "./user.model";
import slugify from "slugify";


@Schema({timestamps:true})
export class Category {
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
        ref: User.name
    })
    updatedBy: string|Types.ObjectId;

    @Prop({
        type: Types.ObjectId,
        ref: "Folder"
    })
    folderid: string|Types.ObjectId;
    
}

export const CategorySchema = SchemaFactory.createForClass(Category);

export const CategoryModel = MongooseModule.forFeature([{name: Category.name, schema: CategorySchema}])

export type CategoryType = HydratedDocument<Category>& Document;
