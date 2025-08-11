import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { Observable } from "rxjs";
import { roles } from "../decrator/role.decrator";



@Injectable()

export class RoleGurd implements CanActivate{
    constructor(private  reflector: Reflector) {}
canActivate(context: ExecutionContext): boolean | Promise<boolean>  {   
    const allowedRoles = this.reflector.getAllAndMerge(roles,[context.getClass(),context.getHandler()]);
    const request = context.switchToHttp().getRequest();
const userrole=request["authUser"].user.role
    if (!userrole) {
        throw new UnauthorizedException('Unauthorized');
    }
    console.log(allowedRoles,userrole);
    return allowedRoles.includes(userrole);
}

}
   