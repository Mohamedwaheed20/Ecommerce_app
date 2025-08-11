import { Type } from "class-transformer";
import { IsMongoId, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { SortOrder, Types } from "mongoose";



export class ProudctDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    description: string;

    @IsString()
    @IsMongoId()
    @Type(() => Types.ObjectId)
    @IsNotEmpty()
    categoryid: string;

    @IsNumber()
    @Type(() => Number)
    @IsNotEmpty()
    basePrice: number;

    @IsNumber()
    @Type(() => Number)
    @IsNotEmpty()
    discount: number;

    @IsNumber()
    @Type(() => Number)
    @IsNotEmpty()
    stock: number;


}

export class ListProductDto {
    @IsNumber()
    @Type(() => Number)
    @IsNotEmpty()
    @IsOptional()
    limit: number;

    @IsNumber()
    @Type(() => Number)
    @IsNotEmpty()
    @IsOptional()
    page: number;

    @IsString()
    @IsNotEmpty()
    @IsOptional()
    sort: { [key: string]: SortOrder };

}
