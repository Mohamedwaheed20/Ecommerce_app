import { ArgumentMetadata, BadRequestException, PipeTransform } from "@nestjs/common";
import { z } from "zod";

export class ZodPipe implements PipeTransform {
    constructor(private readonly schema: z.ZodSchema) {}
    
    transform(value: any, metadata: ArgumentMetadata): any {
        try{
            const result = this.schema.safeParse(value);
           
            return result.data;
        } catch (error) {
            throw new BadRequestException(error.message);
        }
    }   
}