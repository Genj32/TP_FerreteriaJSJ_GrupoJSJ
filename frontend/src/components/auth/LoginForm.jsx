export function LoginForm({
  email,
  setEmail,
  password,
  setPassword,
  error,
  mensajeExito,
  onSubmit,
  onAbrirRecuperar,
  onAbrirRegistro,
}) {
  return (
    <form className="login-card" onSubmit={onSubmit}>
      <img src="/img/logo.png" alt="JSJ" className="login-logo" />
      <h2>Iniciar sesión</h2>

      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        placeholder="Email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <label htmlFor="password">Contraseña</label>
      <input
        id="password"
        type="password"
        placeholder="Contraseña"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {error && <p className="login-error">{error}</p>}
      {mensajeExito && <p className="login-exito">{mensajeExito}</p>}

      <button type="submit">Ingresar</button>

      <p className="login-links">
        <button
          type="button"
          className="link-boton"
          onClick={onAbrirRecuperar}
        >
          ¿Olvidaste tu contraseña?
        </button>
      </p>
      <p className="login-links">
        ¿No tienes una cuenta?{" "}
        <button
          type="button"
          className="link-boton"
          onClick={onAbrirRegistro}
        >
          Regístrate
        </button>
      </p>
    </form>
  );
}