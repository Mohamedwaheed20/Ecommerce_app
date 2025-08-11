import { Body, Controller, Get, Patch, Post, Req, Res, UseGuards, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import { AuthService } from "../service/auth.service";
import { SignupDto } from "../dto/signup.dto";
import { confirmEmailDto, LoginbodyDto, SignupbodyDto } from "../dto/auth-dto";
import { AuthGurd } from "src/commen/GURDS/auth.gurd";
import { authUser, roles } from "src/commen/decrator/role.decrator";
import { RoleGurd } from "src/commen/GURDS/role.gurd";
import { UserModelType } from "src/db/models/user.model";
import { IAuthUser } from "src/commen/types/interface";
import { PerformanceInterceptor } from "src/commen/interceptor/performance-interceptor";

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}
    
    @Post("sign-up")
    // @UseInterceptors(PerformanceInterceptor)
    async signuphandler(
        @Body() body: SignupbodyDto,
        @Res() res: Response
    ) {
        const result = await this.authService.signupservice(body);
        res.status(201).json(result);
    }
    @Post("login")
    async loginhandler(
        @Body() body: LoginbodyDto,
        @Res() res: Response
    ) {
        const result = await this.authService.loginservice(body);
        res.status(200).json(result);
    }

    @Post("logout")
    @roles(['admin','user'])
    @UseGuards(AuthGurd,RoleGurd)

    async logouthandler(
        @authUser() authUser: IAuthUser,
        @Res() res: Response
    ) {
        await this.authService.logoutService(authUser);
        res.status(200).json({message: "LOGOUT"});
    }

    // @Get("profile")
    // @roles(['admin'])
    // @UseGuards(AuthGurd,RoleGurd)
    // async profilehandler(
    //     @Res() res: Response,
    //     @Req() req: Request
    // ) {
    //     const authUser = req['authUser'];
    //     const result = await this.authService.profileservice(authUser);
    //     res.status(200).json(result);
    // }
    @Get("profile")
    @roles(['admin'])
    @UseGuards(AuthGurd,RoleGurd)
    async profilehandler(
        @authUser() authUser: UserModelType,
        @Res() res: Response
    ) {
        const result = await this.authService.profileservice(authUser);
        res.status(200).json(result);
    }


    @Patch("confirm-email")
    // @roles(['admin'])
    // @UseGuards(AuthGurd,RoleGurd)
    async confirmEmailhandler(
        @Res() res: Response,
        @Body() body: confirmEmailDto,
        @Req() req: Request
    ) {
        await this.authService.confirmEmailservice(body);
        res.status(200).json({message: 'Email confirmed'});
    }
    
}