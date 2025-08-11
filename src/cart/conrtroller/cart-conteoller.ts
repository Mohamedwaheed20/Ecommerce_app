import { Body, Controller, Delete, Get, Param, Patch, Post, Put, UseGuards } from "@nestjs/common";
import { CartService } from "../service/cart-service";
import { authUser, roles } from "src/commen/decrator/role.decrator";
import { AuthGurd } from "src/commen/GURDS/auth.gurd";
import { RoleGurd } from "src/commen/GURDS/role.gurd";
import { IAuthUser } from "src/commen/types/interface";
import { addcartdto } from "../dto/cart.dto";



@Controller('cart')
export class CartController {
    constructor(private readonly cartService: CartService) { }

    @Post("add-cart")
    @roles(["user"])
    @UseGuards(AuthGurd,RoleGurd)
    async createCart(
      @Body() body: addcartdto,
      @authUser() authUser: IAuthUser,
    ) {
      const result = await this.cartService.createCart({ body, authUser });

      return {result};
    }
    @Patch("remove-cart/:proudctId")
    @roles(['user'])
    @UseGuards(AuthGurd,RoleGurd) 
    async removeCart(
      @Param('proudctId') proudctId: string,
      @authUser() authUser: IAuthUser,
    ) {
      const result = await this.cartService.removeCart({ proudctId, authUser });
      return {result};
    }
    @Put("update-cart/:proudctId")
    @roles(['user'])
    @UseGuards(AuthGurd,RoleGurd) 
    async updateCart(
      @Param('proudctId') proudctId: string,
      @Body() body: {quantity: number},
      @authUser() authUser: IAuthUser,
    ) {
      const result = await this.cartService.updateCart({ proudctId, quantity:body.quantity, authUser });
      return {result};
    }

    @Get("get-cart")
    @roles(['user'])
    @UseGuards(AuthGurd,RoleGurd) 
    async getCart(
      @authUser() authUser: IAuthUser,
    ) {
      const result = await this.cartService.getCart({ authUser });
      return {result};
    }
  }
