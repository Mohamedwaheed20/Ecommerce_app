import { UserModelType } from "src/db/models/user.model";


export interface IAuthUser {
    user: UserModelType;
    token:object
}