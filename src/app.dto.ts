import { IsNotEmpty, IsString, Validate, ValidationArguments, ValidatorConstraint, ValidatorConstraintInterface } from "class-validator";
import { IsNumber } from "class-validator";
import validator from "validator";



export class AppDto {
    @IsString()
    @IsNotEmpty()
    password: string;   
    @IsString()
    @IsNotEmpty()
    password_confirmation: string;
    @IsString()
    @IsNotEmpty()
    firstName: string;
    @IsString()
    @IsNotEmpty()
    lastName: string;
    @IsNumber()
    @IsNotEmpty()
    age: number;
}