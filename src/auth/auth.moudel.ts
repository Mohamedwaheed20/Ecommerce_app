import { UserRepository } from "src/db/reposorites/user.respo";
import { AuthController } from "./controllers/auth.controller";
import { AuthService } from "./service/auth.service";
import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { UserModel } from "src/db/models/user.model";
import { TokenService } from "src/commen/service/token.service";
import { JwtService } from "@nestjs/jwt";
import { OtpRepository } from "src/db/reposorites/otp-repo";
import { OtpModel, OtpModelModule } from "src/db/models/otp.mode";
import { RevokedTokenRepository } from "src/db/reposorites/revoked-token";
import { RevockedTokenModel } from "src/db/models/revocked-token";
import { LoggerMiddleware } from "src/commen/middellwares/loggre.middellware";


@Module({
    imports: [UserModel,OtpModelModule,RevockedTokenModel],
    controllers: [AuthController],
    providers: [AuthService, UserRepository,TokenService,JwtService,OtpRepository,RevokedTokenRepository],

    exports: [AuthService]
})
export class AuthModule {}


// implements NestModule {
//     configure(consumer: MiddlewareConsumer) {
//         consumer.apply(LoggerMiddleware).forRoutes(AuthController)
//     }