"use client";

// 1. COMPONENTE DA SIDEBAR (SEPARADO)
function Sidebar() {
  return (
    <aside style={{ flex: 1, backgroundColor: '#e2e8f0', padding: '20px', borderRadius: '8px', minWidth: '260px' }}>
      <h3>Informações do Painel</h3>
      
      {/* LOCAL PARA PROJETOS */}
      <div id="projetos" style={{ backgroundColor: 'white', padding: '15px', marginBottom: '15px', borderRadius: '6px', borderLeft: '5px solid #3b82f6' }}>
        <h4 style={{ marginTop: '0', marginBottom: '10px', color: '#1e293b' }}>📁 Projetos</h4>
        <ul style={{ paddingLeft: '20px', margin: '0' }}>
          <li style={{ marginBottom: '5px' }}>Sistema Escolar Web</li>
          <li style={{ marginBottom: '5px' }}>Aplicativo de Finanças</li>
        </ul>
      </div>

      {/* LOCAL PARA EQUIPE */}
      <div id="equipe" style={{ backgroundColor: 'white', padding: '15px', marginBottom: '15px', borderRadius: '6px', borderLeft: '5px solid #3b82f6' }}>
        <h4 style={{ marginTop: '0', marginBottom: '10px', color: '#1e293b' }}> Equipe</h4>
        <ul style={{ paddingLeft: '20px', margin: '0', listStyleType: 'none' }}>
          <li style={{ marginBottom: '8px', fontSize: '14px' }}>• Lorena Maria Gomes Da Silva Marques</li>
          <li style={{ marginBottom: '8px', fontSize: '14px' }}>• Erik José Da Silva</li>
        </ul>
      </div>

      {/* LOCAL PARA DISCIPLINA */}
      <div id="disciplinas" style={{ backgroundColor: 'white', padding: '15px', marginBottom: '15px', borderRadius: '6px', borderLeft: '5px solid #3b82f6' }}>
        <h4 style={{ marginTop: '0', marginBottom: '10px', color: '#1e293b' }}>📚 Disciplinas</h4>
        <ul style={{ paddingLeft: '20px', margin: '0', listStyleType: 'none' }}>
          <li style={{ marginBottom: '10px', fontSize: '14px' }}>
            <strong>TICS I</strong>
            <div style={{ color: '#475569', fontSize: '12px' }}>Prof: Alberto</div>
          </li>
          <li style={{ marginBottom: '5px', fontSize: '14px' }}>
            <strong>Programação WEB I</strong>
            <div style={{ color: '#475569', fontSize: '12px' }}>Prof: Alberto</div>
          </li>
        </ul>
      </div>
    </aside>
  );
}

// 2. COMPONENTE PRINCIPAL DA PÁGINA
export default function Page() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f5f7fa', color: '#333', minHeight: '100vh' }}>
      
      {/* HEADER */}
      <header style={{ backgroundColor: '#1e293b', color: 'white', padding: '20px', textAlign: 'center' }}>
        <h1>Área de Acesso Acadêmico</h1>
        <p>Insira suas credenciais para acessar o painel</p>
      </header>

      {/* NAV */}
      <nav style={{ backgroundColor: '#334155', padding: '10px', textAlign: 'center' }}>
        <a href="#login" style={{ color: 'white', margin: '0 15px', textDecoration: 'none', fontWeight: 'bold' }}>Login</a>
        <a href="#projetos" style={{ color: 'white', margin: '0 15px', textDecoration: 'none', fontWeight: 'bold' }}>Projetos</a>
        <a href="#equipe" style={{ color: 'white', margin: '0 15px', textDecoration: 'none', fontWeight: 'bold' }}>Equipe</a>
      </nav>

      {/* CONTAINER PRINCIPAL */}
      <div style={{ display: 'flex', flexWrap: 'wrap', maxWidth: '1200px', margin: '20px auto', padding: '0 15px', gap: '20px' }}>

        {/* MAIN (Formulário Direto de Login) */}
        <main style={{ flex: 3, backgroundColor: 'white', padding: '35px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', maxWidth: '500px' }}>
          
          <section id="login">
            <h2 style={{ marginBottom: '20px' }}>Identificação</h2>
            
            <form onSubmit={(e) => e.preventDefault()}>
              
              {/* CAMPO DE E-MAIL */}
              <div style={{ marginBottom: '20px' }}>
                <label htmlFor="email" style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px' }}>E-mail cadastrado:</label>
                <input 
                  type="text" 
                  id="email" 
                  name="email" 
                  placeholder="exemplo@escola.com" 
                  required 
                  style={{ width: '100%', padding: '12px', boxSizing: 'border-box', border: '1px solid #cbd5e1', borderRadius: '4px' }} 
                />
              </div>

              {/* CAMPO DE SENHA */}
              <div style={{ marginBottom: '25px' }}>
                <label htmlFor="chave" style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px' }}>Senha de Acesso:</label>
                <input 
                  type="password" 
                  id="chave" 
                  name="chave" 
                  placeholder="Digite sua senha" 
                  required 
                  style={{ width: '100%', padding: '12px', boxSizing: 'border-box', border: '1px solid #cbd5e1', borderRadius: '4px' }} 
                />
              </div>

              {/* BOTÃO DE SUBMIT */}
              <button 
                type="submit" 
                style={{ width: '100%', backgroundColor: '#22c55e', color: 'white', border: 'none', padding: '12px', fontWeight: 'bold', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' }}
              >
                Entrar no Sistema (Submit)
              </button>

            </form>
          </section>

        </main>

        {/* CHAMADA DA SIDEBAR COMO COMPONENTE REACT */}
        <Sidebar />

      </div>

      {/* FOOTER */}
      <footer style={{ backgroundColor: '#1e293b', color: 'white', textAlign: 'center', padding: '15px', marginTop: '40px', position: 'fixed', bottom: 0, width: '100%' }}>
        <p>&copy; 2026 - Painel Acadêmico Semântico.</p>
      </footer>

    </div>
  );
}