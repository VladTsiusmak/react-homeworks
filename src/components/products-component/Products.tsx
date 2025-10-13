import {useEffect, useState} from "react";
import type {IProduct} from "../../models/IProduct.ts";
import {getAllProducts} from "../../service/api.service.ts";
import {Product} from "../product-component/Product.tsx";
import styles from './ProductsComponent.module.css'

export const Products = () => {
    const [products, setProducts] = useState<IProduct[]>([])

    useEffect(() => {
        getAllProducts()
            .then((data) => setProducts(data));
    }, []);
    return(
        <div className={styles.wrapper}>
            {products.map((product) => (<Product key={product.id} product={product}/> ))}
        </div>
    );
};
