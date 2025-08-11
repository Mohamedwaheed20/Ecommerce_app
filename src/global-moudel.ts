import { Global, Module } from "@nestjs/common";
import { UserModel } from "./db/models/user.model";
import { RevockedTokenModel } from "./db/models/revocked-token";
import { UserRepository } from "./db/reposorites/user.respo";
import { RevokedTokenRepository } from "./db/reposorites/revoked-token";
import { JwtService } from "@nestjs/jwt";
import { TokenService } from "./commen/service/token.service";
@Global()
@Module({
    imports: [UserModel,RevockedTokenModel],
    controllers: [],
    providers: [UserRepository,TokenService,RevokedTokenRepository,JwtService],
    exports: [TokenService,UserRepository,RevokedTokenRepository,JwtService,UserModel,RevockedTokenModel]
})
export class GlobalModule {}
