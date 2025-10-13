import type {IProduct} from "../../models/IProduct.ts";
import styles from './ProductComponent.module.css'

type ProductType = {
    product: IProduct;
}

export const Product = ({product}: ProductType) => {
    return(
        <div className={styles.productCard}>
            <h2>{product.title}</h2>
            <img className={styles.productImage} src={product.thumbnail} alt={product.title}/>
            <p className={styles.productInfo}>✏️ Description: {product.description}</p>
            <p className={`${styles.productInfo} ${styles.price}`}>
                💰  Price: {product.price}$
                <span className={styles.discount}>, discount: {product.discountPercentage}%</span>
            </p>
            <p className={`${styles.productInfo} ${styles.rating}`}>⭐ Rating: {product.rating}</p>
            <p className={styles.productInfo}>💡 Stock: {product.stock}</p>
            <p className={styles.productInfo}>❗ Brand: {product.brand}</p>
            <p className={styles.productInfo}>➡ Category: {product.category}</p>
        </div>
    );
};
