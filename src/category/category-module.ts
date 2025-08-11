import { Module } from "@nestjs/common";
import { CategoryController } from "./controllers/category-controller";
import { CategoryService } from "./service/category-service";
import { CategoryRepository } from "src/db/reposorites/category-repo";
import { CategoryModel } from "src/db/models/category.model";
import { UploadCloudService } from "src/commen/service/uploadsileservice-cloudinary";
import { ProductRepository } from "src/db/reposorites/proudct-reprostory";
import { ProductModel } from "src/db/models/proudct-model";


@Module({
    imports: [CategoryModel,ProductModel],
    controllers: [CategoryController],
    providers: [CategoryService,CategoryRepository,UploadCloudService,ProductRepository],
    exports: []
})
export class CategoryModule {}