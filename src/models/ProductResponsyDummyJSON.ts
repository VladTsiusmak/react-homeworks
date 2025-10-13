import type {IProduct} from "./IProduct.ts";

export interface ProductResponseDummyJSON {
    products: IProduct[],
    total: number,
    skip: number,
    limit: number,
}
