import type { IProduct } from "../../models/IProduct.ts";
import styles from './ProductComponent.module.css';

type ProductType = {
    product: IProduct;
};

export const Product = ({ product }: ProductType) => {
    return (
        <article className={styles.productCard}>
            <header>
                <h2 className={styles.productCard}>{product.title}</h2>
                <img className={styles.productImage} src={product.thumbnail} alt={product.title} />
            </header>

            <section className={styles.basicInfo}>
                <p>✏️ <strong>Description:</strong> {product.description}</p>
                <p className={styles.price}>💰 <strong>Price:</strong> {product.price}$ <span className={styles.discount}>Discount: {product.discountPercentage}%</span></p>
                <p className={styles.rating}>⭐ <strong>Rating:</strong> {product.rating}</p>
                <p>💡 <strong>Stock:</strong> {product.stock}</p>
                <p>❗ <strong>Brand:</strong> {product.brand}</p>
                <p>➡ <strong>Category:</strong> {product.category}</p>
                <p>🆔 <strong>SKU:</strong> {product.sku}</p>
                <p>⚖️ <strong>Weight:</strong> {product.weight}g</p>
                <p>📐 <strong>Dimensions:</strong> Width {product.dimensions.width}", Height {product.dimensions.height}", Depth {product.dimensions.depth}"</p>
                <p>📦 <strong>Minimum Order Quantity:</strong> {product.minimumOrderQuantity}</p>
            </section>

            <section className={styles.tags}>
                <strong>#️⃣ Tags:</strong>
                {product.tags.map((tag, index) => (
                    <span key={index} className={styles.tag}>#{tag}</span>
                ))}
            </section>

            <section className={styles.logistics}>
                <p>🛡️ <strong>Warranty:</strong> {product.warrantyInformation}</p>
                <p>🚚 <strong>Shipping:</strong> {product.shippingInformation}</p>
                <p>📦 <strong>Availability:</strong> {product.availabilityStatus}</p>
                <p>🔄 <strong>Return Policy:</strong> {product.returnPolicy}</p>
            </section>

            <section className={styles.reviewSection}>
                <h3>🧑‍💬 Customer Reviews:</h3>
                <ul>
                    {product.reviews.map((review, index) => (
                        <li key={index} className={styles.reviewItem}>
                            <article>
                                <p><strong>{review.reviewerName}</strong> — ⭐ {review.rating}</p>
                                <p>{review.comment}</p>
                                <p className={styles.reviewDate}>🗓️ {new Date(review.date).toLocaleDateString()}</p>
                            </article>
                        </li>
                    ))}
                </ul>
            </section>

            <section className={styles.metaSection}>
                <p>🕒 <strong>Created:</strong> {new Date(product.meta.createdAt).toLocaleDateString()}</p>
                <p>🕒 <strong>Updated:</strong> {new Date(product.meta.updatedAt).toLocaleDateString()}</p>
                <p>🏷️ <strong>Barcode:</strong> {product.meta.barcode}</p>
                <img src={product.meta.qrCode} alt="QR Code" className={styles.qrImage} />
            </section>
        </article>
    );
};
