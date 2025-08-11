import { Module } from "@nestjs/common";
import { CartModel } from "src/db/models/cart-model";
import { CartRepository } from "src/db/reposorites/cart-repo";
import { CartController } from "./conrtroller/cart-conteoller";
import { CartService } from "./service/cart-service";
import { ProductModel } from "src/db/models/proudct-model";
import { ProductRepository } from "src/db/reposorites/proudct-reprostory";

@Module({
    imports: [CartModel,ProductModel],
    controllers: [CartController],
    providers: [CartRepository, CartService,ProductRepository],
    exports: []
})
export class CartModule { } 