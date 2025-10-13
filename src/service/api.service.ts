import type {IProduct} from "../models/IProduct.ts";
import type {ProductResponsyDummyJSON} from "../models/ProductResponsyDummyJSON.ts";

const endpointProducts = import.meta.env.VITE_API_BASE_URL + '/products'

export const getAllProducts = async (): Promise<IProduct[]> => {
    const response: ProductResponsyDummyJSON = await fetch(endpointProducts)
        .then(value => value.json())
    return response.products;
}



