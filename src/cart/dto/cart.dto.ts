import { Type } from "class-transformer";
import { IsMongoId, IsNumber, IsString } from "class-validator";
import { Types } from "mongoose";



export class addcartdto {


    @IsMongoId()
    @Type(() => Types.ObjectId)
    proudctId: string|Types.ObjectId;

    @IsNumber()
    quantity: number;
}