import { FormEvent, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import type { Location } from "react-router-dom";
import { login } from "../../api/auth";
import { useAuthStore } from "../../store/authStore";
import styles from "./LoginPage.module.scss";
import { useI18n } from "../../i18n/I18nProvider";

type LocationState = {
  from?: Location;
};

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const setAuth = useAuthStore((state) => state.setAuth);
  const { t } = useI18n();

  const [username, setUsername] = useState("emilys");
  const [password, setPassword] = useState("emilyspass");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{
    username?: string;
    password?: string;
  }>({});

  const validate = () => {
    const errors: { username?: string; password?: string } = {};
    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();

    if (!trimmedUsername) {
      errors.username = t("login.validation.required", {
        field: t("login.username")
      });
    } else if (trimmedUsername.length < 3) {
      errors.username = t("login.validation.min", {
        field: t("login.username")
      });
    }

    if (!trimmedPassword) {
      errors.password = t("login.validation.required", {
        field: t("login.password")
      });
    } else if (trimmedPassword.length < 3) {
      errors.password = t("login.validation.min", {
        field: t("login.password")
      });
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) {
      return;
    }
    setLoading(true);
    setError(null);

    try {
      const { accessToken, user } = await login(username, password);
      setAuth(accessToken, user);
      const state = location.state as LocationState | null;
      navigate(state?.from?.pathname ?? "/dashboard", { replace: true });
    } catch (err) {
      setError(t("login.error"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={styles.container}>
      <div className={styles.card}>
        <h1>{t("login.title")}</h1>
        <p className={styles.subtitle}>{t("login.subtitle")}</p>
        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={styles.field}>
            <span>{t("login.username")}</span>
            <input
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              required
            />
            {fieldErrors.username ? (
              <span className={styles.fieldError}>{fieldErrors.username}</span>
            ) : null}
          </label>
          <label className={styles.field}>
            <span>{t("login.password")}</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />
            {fieldErrors.password ? (
              <span className={styles.fieldError}>{fieldErrors.password}</span>
            ) : null}
          </label>
          {error ? <div className={styles.error}>{error}</div> : null}
          <button type="submit" disabled={loading}>
            {loading ? t("login.signingIn") : t("login.signIn")}
          </button>
        </form>
        <div className={styles.helper}>
          {t("login.demo", {
            username: "emilys",
            password: "emilyspass"
          })}
        </div>
      </div>
    </section>
  );
};

export default LoginPage;
