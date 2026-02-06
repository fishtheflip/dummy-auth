import { useEffect, useState } from "react";
import { getProducts, Product } from "../../api/products";
import { useAuthStore } from "../../store/authStore";
import styles from "./DashboardPage.module.scss";
import { useI18n } from "../../i18n/I18nProvider";

const DashboardPage = () => {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const { t } = useI18n();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadProfile = async () => {
      try {
        const [productsData] = await Promise.all([getProducts(12)]);
        if (isMounted) {
          setProducts(productsData.products);
        }
      } catch (err) {
        if (isMounted) {
          setError(t("dashboard.loadError"));
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadProfile();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <h1>
          {t("dashboard.welcome", {
            suffix: user ? `, ${user.firstName}` : ""
          })}
        </h1>
        <p>{t("dashboard.jwt")}</p>
      </div>

      <div className={styles.content}>
        <div className={styles.panelWide}>
          <div className={styles.productsHeader}>
            <h2>{t("dashboard.products")}</h2>
            <span className={styles.meta}>{t("dashboard.showing")}</span>
          </div>
          {loading ? (
            <div className={styles.meta}>{t("dashboard.loadingProducts")}</div>
          ) : null}
          {error ? <div className={styles.error}>{error}</div> : null}
          {!loading && products.length ? (
            <div className={styles.productsGrid}>
              {products.slice(0, 12).map((product) => (
                <article key={product.id} className={styles.productCard}>
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className={styles.productImage}
                  />
                  <div className={styles.productBody}>
                    <h3>{product.title}</h3>
                    <p>{product.description}</p>
                    <div className={styles.productMeta}>
                      <span>${product.price}</span>
                      <span>{product.rating.toFixed(1)}★</span>
                    </div>
                    {isAuthenticated ? (
                      <button
                        type="button"
                        className={styles.addToCart}
                        aria-label={`${t("dashboard.addToCart")} ${product.title}`}
                      >
                        {t("dashboard.addToCart")}
                      </button>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export default DashboardPage;
