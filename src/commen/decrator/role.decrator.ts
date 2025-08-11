import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import { Reflector } from "@nestjs/core";



export const roles=Reflector.createDecorator<string[]>();

// export const roles=(roles:string[])=> SetMetadata('roles',roles)


export const authUser=createParamDecorator((data:unknown,ctx:ExecutionContext)=>{
    const req=ctx.switchToHttp().getRequest();
    return req.authUser;
})