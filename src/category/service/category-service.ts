import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import slugify from "slugify";
import { CategoryRepository } from "src/db/reposorites/category-repo";

@Injectable()
export class CategoryService {
    constructor(private readonly categoryRepository: CategoryRepository) {}
async createCategory({name,authUser}) {
    const category = await this.categoryRepository.findOne({filter:{name}})
    if (category) {
        throw new ConflictException('Category already exists')
    }
return await this.categoryRepository.create({name, addedBy: authUser.user._id})}
async getAllCategory(categoryId:string) {
    return await this.categoryRepository.findOne({filter:{_id:categoryId}})
}

async updateCategory({name,authUser,categoryId}) {

    const category = await this.getAllCategory(categoryId)
    if (!category) {
        throw new NotFoundException('Category not found')
    }
//     if (image) {
//         const oldpublicid = category.image["public_id"].split(`${category.folderid}/`)[1]
// const data=await this.uploadCloudService.uploadFile(image.path,{folder:`${process.env.cloudnary_name}/category/${category.folderid}`
// public_id:oldpublicid})
//         category.image["secure_url"] = data.secure_url
//     }
    if (name) {
        
    
    const category2 = await this.categoryRepository.findOne({filter:{name}})
    if (category2) {
        throw new ConflictException('Category already exists')
    }
    category.name = name
    category.slug = slugify(name)
}
category.updatedBy = authUser.user._id
    return await category.save()
    
}

async deleteCategory(categoryId: string) {
    return await this.categoryRepository.deleteCategory(categoryId)
}

}