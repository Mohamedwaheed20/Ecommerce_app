

import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { BaseService } from "../base.service";
import { User, UserModel, UserModelType } from "../models/user.model";
import { Model } from "mongoose";
import { Category, CategoryType } from "../models/category.model";
import { ProductRepository } from "./proudct-reprostory";
import { UploadCloudService } from "src/commen/service/uploadsileservice-cloudinary";

@Injectable()



export class CategoryRepository extends BaseService<CategoryType> {
    constructor(@InjectModel(Category.name) private readonly CategoryModel: Model<CategoryType>,
        private readonly productRepository: ProductRepository,
        private readonly uploadCloudService: UploadCloudService) {
        super(CategoryModel);
    }
    async findByEmail(email: string): Promise<CategoryType | null> {
        return this.CategoryModel.findOne({ email });
    }

    async deleteCategory(categoryid: string) {
        const category = await this.deleteOne({ _id: categoryid })
        if (!category) {
            throw new NotFoundException('Category not found')
        }
        const reslatedproducts = await this.productRepository.deleteMany({ categoryid })
        // if(category.image){
        //     await this.uploadCloudService.deleteFolderByPrefix(category.image)
        // }
        return true
    }
    
}