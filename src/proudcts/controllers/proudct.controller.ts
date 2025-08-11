import { Body, Controller, Get, Post, Query, Req, Res, UploadedFile, UploadedFiles, UseGuards, UseInterceptors } from "@nestjs/common";
import { ProductService } from "../service/proudct-servie";
import { authUser, roles } from "src/commen/decrator/role.decrator";
import { FilesInterceptor } from "@nestjs/platform-express";
import { AuthGurd } from "src/commen/GURDS/auth.gurd";
import { RoleGurd } from "src/commen/GURDS/role.gurd";
import { IAuthUser } from "src/commen/types/interface";
import { Request, Response } from "express";
import { uploadfile } from "src/commen/utils/multer";
import { ImageExtensions } from "src/constant/constant";
import { ListProductDto, ProudctDto } from "../dto/proudct.dto";



@Controller('product')
export class ProductController {
    constructor(private readonly productService: ProductService) {}

    @Post("create")
    @roles(['admin'])
    @UseInterceptors(FilesInterceptor("images", 3, uploadfile({ path: "proudct", allowedFileTypes: ImageExtensions })))
    @UseGuards(AuthGurd, RoleGurd)
    async createProduct(
      @Body() body: ProudctDto,
      @authUser() authuser: IAuthUser,
      @UploadedFiles() files: Express.Multer.File[],
    ) {
      return await this.productService.createProduct({ body, authuser, files });
    }
    
    @Get("list")
    async listProduct(@Req() req: Request) {
      return await this.productService.listProduct(req["parsedQuery"]);
    }
    
}   