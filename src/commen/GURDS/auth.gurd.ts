import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { TokenService } from "../service/token.service";
import { UserRepository } from "src/db/reposorites/user.respo";
import { filter } from "rxjs";
import { RevokedTokenRepository } from "src/db/reposorites/revoked-token";
import { IAuthUser } from "../types/interface";



@Injectable()
export class AuthGurd implements CanActivate {
    constructor(private readonly tokenService: TokenService,
        private readonly userRepository: UserRepository,
        private readonly revokedTokenRepository: RevokedTokenRepository
    ) {}
    async canActivate(context: ExecutionContext): Promise<boolean> {
        try {
        const request = context.switchToHttp().getRequest();
      const {   accesstoken} = request.headers;
      if (!accesstoken) {
        throw new UnauthorizedException('Unauthorized');
      }
      const decoded = this.tokenService.verify(accesstoken,{
        secret: process.env.acc_token_secret
      });
      const revokedToken = await this.revokedTokenRepository.findOne({filter:{tokenId: decoded.jti}});
      if (revokedToken) {
        throw new UnauthorizedException('Unauthorized');
      }
      const user = await this.userRepository.findOne({filter:{_id: decoded._id}});
      if (!user) {
        throw new UnauthorizedException('Unauthorized');
      }
request.authUser = {user,token:decoded } as IAuthUser;
        return true;
    } catch (error) {
        console.log("auth guard error",error);
               throw new UnauthorizedException('Unauthorized');
    }
}
}
