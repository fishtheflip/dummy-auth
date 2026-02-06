import { NavLink, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import styles from "./Layout.module.scss";
import { useI18n } from "../i18n/I18nProvider";

const Layout = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const { locale, setLocale, t } = useI18n();

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.brand}>{t("header.brand")}</div>
        <nav className={styles.nav}>
          {!isAuthenticated ? (
            <NavLink to="/login" className={styles.link}>
              {t("header.login")}
            </NavLink>
          ) : (
            <div className={styles.userBlock}>
              <span className={styles.userName}>
                {user?.firstName} {user?.lastName}
              </span>
              <button className={styles.logout} onClick={logout} type="button">
                {t("header.logout")}
              </button>
            </div>
          )}
          <select
            className={styles.locale}
            value={locale}
            onChange={(event) => setLocale(event.target.value as "en" | "ru")}
            aria-label={t("header.language")}
          >
            <option value="en">EN</option>
            <option value="ru">RU</option>
          </select>
        </nav>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <span>{new Date().getFullYear()}</span>
        {isAuthenticated && user?.email ? (
          <span>{t("header.loggedAs", { email: user.email })}</span>
        ) : null}
      </footer>
    </div>
  );
};

export default Layout;
