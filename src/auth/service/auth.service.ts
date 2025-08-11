import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { compare, hash } from "src/commen/security/hash.security";
import { UserRepository } from "src/db/reposorites/user.respo";
import { User, UserModelType } from "src/db/models/user.model";
import { SignupDto } from "../dto/signup.dto";
import { confirmEmailDto, SignupbodyDto } from "../dto/auth-dto";
import { Events } from "src/commen/utils/send-email";
import { TokenService } from "src/commen/service/token.service";
import { v4 as uuidv4 } from "uuid";
import { OtpRepository } from "src/db/reposorites/otp-repo";
import { otpType } from "src/commen/types/types";
import { IAuthUser } from "src/commen/types/interface";
import { RevokedTokenRepository } from "src/db/reposorites/revoked-token";
@Injectable()
export class AuthService {
    constructor(private readonly userRepository: UserRepository,
        private readonly tokenService: TokenService,
        private readonly otpRepository: OtpRepository,
        private readonly revokedTokenRepository: RevokedTokenRepository
    ) {}
    
    async signupservice(body: SignupbodyDto): Promise<UserModelType> {
        const {firstName, lastName, email, password, age, role,gender,dob,phoneNumber} = body;
        
        const user = await this.userRepository.findByEmail(email);
        if (user) {
            throw new ConflictException('User already exists');
        }
        
        const hashedPassword = hash(password);
       
        const newUser = await this.userRepository.create({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            age,
            role,
            gender,
            dob,
            phoneNumber

             
        });
        const otp= Math.floor(100000 + Math.random() * 900000);
        await this.otpRepository.createotp({
            userId: newUser._id,
            otp:otp.toString(),
            otpType: otpType.confirm,
            expiryAt: new Date(Date.now() + 1000 * 60 * 5)
        });
        Events.emit('sendEmail', {
            to: process.env.email_user,
            subject: 'OTP for signup',
            html: `Your OTP is ${otp}`
        });
        return newUser;

    }

    async  loginservice(body){
        try {
            const {email, password} = body;
            const user = await this.userRepository.findByEmail(email);
            if (!user || !compare(password, user.password)) {
                throw new NotFoundException('user not found');
            }
            const tokenpayload = {
                _id: user._id,
                email: user.email,
                role: user.role
            }
          const accesstoken = this.tokenService.generate(
            tokenpayload,{
                secret: process.env.acc_token_secret,
                expiresIn: process.env.JWT_EXPIRATION,
                jwtid: uuidv4()
            }
          );
          const refreshtoken = this.tokenService.generate(
            tokenpayload,{
                secret: process.env.ref_token_secret,
                expiresIn: process.env.ref_token_expiration,
                jwtid: uuidv4()
            }
          );
          return {accesstoken, refreshtoken};
            
        } catch (error) {
            throw new BadRequestException('Invalid credentials');
        }
    }

    async profileservice(authUser: UserModelType) {
        return await this.userRepository.findByEmail(authUser.email);
    }

    async confirmEmailservice(body: confirmEmailDto) {  
        const {email, otp} = body;
        const user = await this.userRepository.findByEmail(email);
        if (!user) {
            throw new NotFoundException('user not found');
        }
        const returnedotp= await this.otpRepository.findOne({filter:{userId: user._id,otpType: otpType.confirm}});
        if (!returnedotp) { 
            throw new NotFoundException('otp not found');
        }
        if (!compare(otp, returnedotp.otp)) {
            throw new BadRequestException('Invalid otp');
        }
        if (returnedotp.expiryAt < new Date()) {
            throw new BadRequestException('OTP expired');
        }
        user.isemailverified = true;
        // await user.save();
        await this.userRepository.save(user);
        
        //delete otp
        await this.otpRepository.deleteOne({_id: returnedotp._id});
       return {message: 'Email confirmed'};
    }   
    async logoutService(authUser: IAuthUser) {
        return await this.revokedTokenRepository.create({
            tokenId: authUser.token["jti"],
            userId: authUser.user._id,
            expiryAt: authUser.token["exp"]
        })
    }
}


