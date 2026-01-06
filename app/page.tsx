export default function Page() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', background: '#0b1220', color: '#e6eef8', fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial' }}>
      <div style={{ textAlign: 'center', maxWidth: 760 }}>
        <h1 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', margin: 0 }}>Portafolio — Próximamente</h1>
        <p style={{ marginTop: '0.8rem', color: '#cbd5e1' }}>
          Hola — estoy preparando mi portafolio. Mientras tanto, esta página temporal evita que el dominio quede vacío.
        </p>
        <div style={{ marginTop: '1.2rem' }}>
          <a href="mailto:jesusrosales07537@gmail.com" style={{ color: '#7dd3fc', textDecoration: 'none' }}>Contáctame</a>
        </div>
        <div style={{ marginTop: '1.2rem', color: '#94a3b8', fontSize: '0.9rem' }}>
          Vuelve pronto — gracias por pasarte.
        </div>
      </div>
    </main>
  )
}
