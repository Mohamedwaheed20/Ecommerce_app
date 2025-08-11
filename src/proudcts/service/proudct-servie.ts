import { BadRequestException, Injectable } from "@nestjs/common";
import { ProductRepository } from "src/db/reposorites/proudct-reprostory";
import { CategoryService } from "src/category/service/category-service";
import { UploadCloudService } from "src/commen/service/uploadsileservice-cloudinary";
import { ListProductDto } from "../dto/proudct.dto";


@Injectable()
export class ProductService {
    constructor(private readonly categoryService: CategoryService,
        private readonly productRepository: ProductRepository,
        private readonly uploadCloudService: UploadCloudService) {}

   async createProduct({body,authuser,files}){
    const addedBy = authuser.user._id;
    const {title,description,categoryid,basePrice,discount,stock} = body;
    const category = await this.categoryService.getAllCategory(categoryid)
    if(!category){
        throw new BadRequestException("Invalid category id");
    }
    const proudctobecreated = {
        title,
        description,
        categoryid,
        basePrice,
        discount,
        stock,
        addedBy,
        overallRating:0
    
    }
    console.log(files)
    if(!files?.length){
        throw new BadRequestException("no file uploaded");
    }
    const folderid = Math.random().toString(36).substring(2,9);
    const folder=`${process.env.cloudnary_name}/category/${category.folderid}/proudct/${folderid}`
    const path= files.map(file=>file.path)
    proudctobecreated["image"] = await this.uploadCloudService.uploadFiles(path,{folder})
    proudctobecreated["folderid"] = folderid
    return await this.productRepository.create(proudctobecreated)
    
   }

   async listProduct(query:ListProductDto){
    const {limit,sort,page} = query;
    const skip = (page - 1) * limit;
    const option={
        limit,
        skip,
        sort,
        
    }
    return await this.productRepository.findMany(option)
   }
    }
   

