import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import "./Login.css";
import Button from "../components/ui/Button";
import { translations } from "../i18n/translations";

function Login({ language }) {
  const t = translations[language];
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setIsLoading(true);

    const { data, error } = isRegister
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      const translatedErrors = {
        "Invalid login credentials": t.login.errors.invalidCredentials,
        "User already registered": t.login.errors.alreadyRegistered,
        "Password should be at least 6 characters.":
          t.login.errors.weakPassword,
        "Password should be at least 6 characters":
          t.login.errors.weakPassword,
        "Unable to validate email address: invalid format":
          t.login.errors.invalidEmail,
      };
      setMessage(translatedErrors[error.message] ?? error.message);
    } else if (data.session) {
      navigate("/dashboard");
    } else {
      setMessage(t.login.checkEmailMessage);
    }

    setIsLoading(false);
  }

  return (
    <main className="login">
      <section className="login__card" aria-labelledby="login-title">
        <header className="login__header">
          <h1 id="login-title" className="login__title">
            {isRegister ? t.login.createYourAccount : t.login.welcomeBack}
          </h1>
          <p className="login__description">
            {isRegister
              ? t.login.registerDescription
              : t.login.loginDescription}
          </p>
        </header>
        <div className="login__content">
          <form className="login__form" onSubmit={handleSubmit}>
            <div className="login__field">
              <label className="login__label" htmlFor="login-email">
                {t.common.email}
              </label>
              <input
                className="login__input"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder={t.login.emailPlaceholder}
                required
              />
            </div>

            <div className="login__field">
              <label className="login__label" htmlFor="login-password">
                {t.common.password}
              </label>
              <input
                className="login__input"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                id="login-password"
                name="password"
                type="password"
                autoComplete={isRegister ? "new-password" : "current-password"}
                placeholder={t.login.passwordPlaceholder}
                required
              />
            </div>

            <div className="login__options">
              <a
                className="login__link login__link--disabled"
                aria-disabled="true"
              >
                {t.login.forgotPassword}
              </a>
            </div>

            <Button type="submit" fullWidth disabled={isLoading}>
              {isLoading
                ? t.common.loading
                : isRegister
                  ? t.login.createAccount
                  : t.common.logIn}
            </Button>
            {message && (
              <p className="login__message" role="status">
                {message}
              </p>
            )}
          </form>

          <div className="login__divider" aria-hidden="true">
            <span className="login__divider-text">{t.common.or}</span>
          </div>

          <aside
            className="login__alternatives"
            aria-label={t.login.otherSignInOptions}
          >
            <Button
              variant="secondary"
              icon="fa-brands fa-google"
              fullWidth
              disabled
            >
              {t.login.continueWithGoogle}
            </Button>
            {/* <Button
              variant="secondary"
              icon="fa-brands fa-facebook"
              fullWidth
              disabled
            >
              {t.login.continueWithFacebook}
            </Button>
            <Button
              variant="secondary"
              icon="fa-brands fa-apple"
              fullWidth
              disabled
            >
              {t.login.continueWithApple}
            </Button> */}

            <p className="login__register">
              {isRegister
                ? t.login.alreadyHaveAccount
                : t.login.dontHaveAccount}{" "}
              <button
                type="button"
                className="login__link"
                onClick={() => {
                  setIsRegister(!isRegister);
                  setMessage("");
                }}
              >
                {isRegister ? t.common.logIn : t.login.createAccount}
              </button>
            </p>
          </aside>
        </div>
      </section>
    </main>
  );
}

export default Login;
