import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { CartRepository } from "src/db/reposorites/cart-repo";
import { ProductRepository } from "src/db/reposorites/proudct-reprostory";



@Injectable()
export class CartService {
    constructor(private readonly cartRepository: CartRepository,
        private readonly productRepository: ProductRepository   
    ) { }
    async createCart({body, authUser}) {
        const { proudctId, quantity } = body;
        const userId = authUser.user._id;
        const product= await this.productRepository.findOne({filter:{_id: proudctId}});
        if (!product) {
            throw new NotFoundException('Product not found')
        }
        if(quantity>product.stock) {
            throw new BadRequestException('Not enough stock')
        }

        const usercart = await this.cartRepository.findOne({filter:{userId}});
        if (!usercart) {
            return await this.cartRepository.create({userId, proudcts: [{ proudctId, quantity, finalPrice: product.finalPrice }]});
        }
        const isproductexists = usercart.proudcts.find(product => product.proudctId.equals(proudctId));
        if(isproductexists) {
            throw new BadRequestException('Product already exists in cart');
        }
        usercart.proudcts.push({ proudctId, quantity, finalPrice: product.finalPrice });
    return await   usercart.save();
    }

    async  removeCart({proudctId, authUser}) {
        const userId = authUser.user._id;
        const product= await this.productRepository.findOne({filter:{_id: proudctId}});
        if (!product) {
            throw new NotFoundException('Product not found')
        }
const usercart= await this.cartRepository.findOne({filter:{userId,"proudcts.proudctId": proudctId}});
if(!usercart) {
    throw new NotFoundException('Product not found in cart')
}
usercart.proudcts= usercart.proudcts.filter(product => !product.proudctId.equals(proudctId));
return await usercart.save();
    }


    async updateCart({proudctId, quantity, authUser}) {
        const userId = authUser.user._id;
       
        const usercart= await this.cartRepository.findOne({filter:{userId,"proudcts.proudctId": proudctId}});
        if(!usercart) {
            throw new NotFoundException('Product not found in cart')
        }
        const product= await this.productRepository.findOne({filter:{_id: proudctId}});
        if (!product) {
            throw new NotFoundException('Product not found')
        } if(quantity>product.stock) {
            throw new BadRequestException('Not enough stock')
        }
        usercart.proudcts.find(product=>{
            if(product.proudctId.equals(proudctId)) {
               
                product.quantity = quantity;
                return product;
            }
        })
        return await usercart.save();
    }

    async getCart({authUser}) {
        const userId = authUser.user._id;
        const usercart = await this.cartRepository.findOne({filter:{userId}});
        if (!usercart) {
            return await this.cartRepository.create({userId, proudcts: []});
        }
        return usercart;
    }
}
