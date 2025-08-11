import { Module } from "@nestjs/common";
import { ProductService } from "./service/proudct-servie";
import { ProductRepository } from "src/db/reposorites/proudct-reprostory";
import { ProductController } from "./controllers/proudct.controller";
import { ProductModel } from "src/db/models/proudct-model";
import { CategoryModel } from "src/db/models/category.model";
import { CategoryRepository } from "src/db/reposorites/category-repo";
import { UploadCloudService } from "src/commen/service/uploadsileservice-cloudinary";
import { CategoryService } from "src/category/service/category-service";


@Module({
    imports: [ProductModel,CategoryModel],
    controllers: [ProductController],
    providers: [ProductService,ProductRepository,CategoryRepository,UploadCloudService,CategoryService],
    exports: []
})
export class ProductModule {}