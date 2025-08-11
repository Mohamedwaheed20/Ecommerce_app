import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { hashSync } from "bcrypt";
import { Hash, hash } from "crypto";
import { Document, HydratedDocument } from "mongoose";
import { encryptData } from "src/commen/security/encruption-security";
import { genderenum, UserRole } from "src/commen/types/types";


@Schema()
export class User {
    @Prop({
        required: true,
        type: String
    })
    firstName: string;

    @Prop({
        required: true,
        type: String
    })
    lastName: string;

    @Prop()
    age: number;

    @Prop({
        required: true,
        type: String,
        unique:true,
        index:{name:"email unique"}

    })
    email: string;
    @Prop({
        required: true,
        type: String
    })
    password: string;
    @Prop({
        type: String,
        enum: UserRole,
        default: UserRole.USER
    })
    role: string;

    @Prop({
        type:String,
        enum:genderenum

    })
    gender: string;

    @Prop({
        required: true,
        type: String,
    })
    phoneNumber: string;

    @Prop({
        type: Boolean,
        default: false
    })
isemailverified: boolean;    

    @Prop({
        type: Date
        
    })
dob: Date;
@Prop({
    type: Boolean,
    default: false
})

isdeleted: boolean; 
}

export const UserSchema = SchemaFactory.createForClass(User);

UserSchema.pre('save', function () {
    const changes=this.getChanges()['$set']
    // if (changes.password) {
    //     this.password = hashSync(changes.password,10);
    // }
    if(changes.phoneNumber){
        this.phoneNumber = encryptData(changes.phoneNumber,process.env.ENCRYPTION_SECRET as string);
    }
});

export  const UserModel  =   MongooseModule.forFeature([{name: User.name, schema: UserSchema}])  

export type UserModelType = HydratedDocument<User>& Document;