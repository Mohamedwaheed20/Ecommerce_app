import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from "@nestjs/common";


@Injectable()
export class PasswordMatcherPipes  implements PipeTransform {
    transform(value: any, metadata:ArgumentMetadata ) {
        if(value.password !== value.password_confirmation) {
            throw new BadRequestException('Password do not match');
        }
        return value;
    }

    
}