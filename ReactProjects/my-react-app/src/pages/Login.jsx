import "./Login.css";

export default function Login() {
  return (
    <main className="login-page">
      <section className="login-left">
        <div className="login-overlay"></div>

        <div className="login-left-content">
          <div className="brand">Urban Sanctuary</div>

          <div className="hero-text">
            <h1>Find your peace in the heart of Douala.</h1>
            <p>
              Curated living spaces designed for the modern professional.
              Experience the sanctuary you deserve.
            </p>
          </div>

          <div className="social-proof">
            <div className="avatars">
              <div className="avatar"></div>
              <div className="avatar"></div>
              <div className="avatar"></div>
            </div>
            <span>+500 professionals already staying</span>
          </div>
        </div>
      </section>

      <section className="login-right">
        <div className="login-form-box">
          <div className="mobile-brand">Urban Sanctuary</div>

          <div className="login-header">
            <h2>Welcome back</h2>
            <p>Please enter your details to access your sanctuary.</p>
          </div>

          <form className="login-form">
            <div className="form-group">
              <label>Email or Phone Number</label>
              <input type="text" placeholder="e.g. name@company.com" />
            </div>

            <div className="form-group">
              <div className="password-label-row">
                <label>Password</label>
                <a href="/">Forgot Password?</a>
              </div>
              <input type="password" placeholder="••••••••" />
            </div>

            <button type="submit" className="login-btn">
              Log In
            </button>
          </form>

          <div className="divider">
            <span>or continue with</span>
          </div>

          <div className="social-buttons">
            <button className="social-btn">Google</button>
            <button className="social-btn">Apple</button>
          </div>

          <p className="register-text">
            Don&apos;t have an account?
            <a href="/register"> Create an account</a>
          </p>
        </div>
      </section>
    </main>
  );
}