import { Link } from "react-router-dom";
import styles from "./NotFoundPage.module.scss";
import { useI18n } from "../../i18n/I18nProvider";

const NotFoundPage = () => {
  const { t } = useI18n();

  return (
    <section className={styles.container}>
      <h1>{t("notFound.title")}</h1>
      <p>{t("notFound.body")}</p>
      <Link to="/dashboard" className={styles.link}>
        {t("notFound.link")}
      </Link>
    </section>
  );
};

export default NotFoundPage;
