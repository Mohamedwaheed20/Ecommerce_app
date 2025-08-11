import { Controller, Delete, Get, Param, Put, UploadedFile, UseGuards, UseInterceptors } from "@nestjs/common";


import { Body, Post, Res } from "@nestjs/common";
import { authUser, roles } from "src/commen/decrator/role.decrator";
import { IAuthUser } from "src/commen/types/interface";
import { CategoryService } from "../service/category-service";
import { AuthGurd } from "src/commen/GURDS/auth.gurd";
import { RoleGurd } from "src/commen/GURDS/role.gurd";
import { Response } from "express";
import { FilesInterceptor } from "@nestjs/platform-express";
import { diskStorage } from "multer";
import { uploadfile } from "src/commen/utils/multer";
import { ImageExtensions } from "src/constant/constant";
@Controller('category')
export class CategoryController {

    
    constructor(private readonly categoryService: CategoryService) {}
@Post("create")
@roles(['admin'])
@UseInterceptors(FilesInterceptor("image",))
@UseGuards(AuthGurd,RoleGurd) 
async createCategory(@Body("name") name: string,
  @UploadedFile() image: Express.Multer.File,
  @authUser() authUser: IAuthUser,@Res() res:Response) {
   const result = await this.categoryService.createCategory({name,authUser})
     res.status(201).json({message:"Category created successfully",data:result})
} 

@Put("update/:categoryId")
@roles(['admin'])
@UseInterceptors(FilesInterceptor("image",))
@UseGuards(AuthGurd,RoleGurd) 
async updateCategory(@Body("name") name: string,
@Param("categoryId") categoryId: string,
  @authUser() authUser: IAuthUser,@Res() res:Response,
  @UploadedFile() image?: Express.Multer.File,
) {
   const result = await this.categoryService.updateCategory({name,authUser,categoryId})
     res.status(201).json({message:"Category updated successfully",data:result})
} 

@Get("get/:categoryId")
async getCategory(
  
  @Param("categoryId") categoryId: string, @Res() res:Response) {
    const result = await this.categoryService.getAllCategory(categoryId)
    res.status(200).json({message:"Category fetched successfully",data:result})
}

@Delete("delete/:categoryId")

@roles(['admin'])
@UseGuards(AuthGurd,RoleGurd) 
async deleteCategory(@Param("categoryId") categoryId: string, @Res() res:Response) {
    const result = await this.categoryService.deleteCategory(categoryId)
    res.status(200).json({message:"Category deleted successfully",data:result})
}
}