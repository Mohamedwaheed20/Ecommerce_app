import { Type } from "class-transformer";
import { IsEmail, IsString, IsNumber, IsNotEmpty, IsEnum, IsDate } from "class-validator";
import { genderenum, UserRole } from "src/commen/types/types";

export class SignupbodyDto {
    @IsString()
    @IsNotEmpty()
    firstName: string;
    @IsString()
    @IsNotEmpty()
    lastName: string;
    @IsEmail()
    @IsNotEmpty()
    email: string;
    @IsString()
    @IsNotEmpty()
    password: string;
    @IsNumber()
    @IsNotEmpty()
    age: number;
@IsEnum(UserRole)   
    role?: string;

    
    @IsEnum(genderenum)   

    gender: string;

    @IsDate()
    @Type(() => Date)
    @IsNotEmpty()
    dob: Date;

    @IsString()
    @IsNotEmpty()
    phoneNumber: string;
}

export class LoginbodyDto {
    @IsEmail()
    @IsNotEmpty()
    email: string;
    @IsString()
    @IsNotEmpty()
    password: string;
  
    
}

export class confirmEmailDto {
    @IsString()
    @IsNotEmpty()
    otp: string;
    @IsString()
    @IsNotEmpty()
    email: string;
}
