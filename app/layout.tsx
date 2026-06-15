import type { Metadata } from "next";
import Link from "next/link"; // Componente nativo do Next para navegar pelas pastas

export const metadata: Metadata = {
  title: "Painel Acadêmico",
  description: "Gerenciamento de rotas e semântica",
};

// Componente da Sidebar limpa - SEM AS LISTAS DE INFORMAÇÕES
function Sidebar() {
  return (
    <aside style={{ flex: 1, backgroundColor: '#e2e8f0', padding: '20px', borderRadius: '8px', minWidth: '260px', height: 'fit-content' }}>
      <h3 style={{ marginTop: '0', color: '#1e293b', marginBottom: '20px' }}>Menu do Painel</h3>
      
      {/* Botão limpo para a pasta Projeto */}
      <div style={{ backgroundColor: 'white', padding: '15px', marginBottom: '12px', borderRadius: '6px', borderLeft: '5px solid #3b82f6', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <Link href="/projeto" style={{ color: '#1e293b', textDecoration: 'none', fontWeight: 'bold', display: 'block' }}>
           Acessar Projetos
        </Link>
      </div>

      {/* Botão limpo para a pasta Equipe */}
      <div style={{ backgroundColor: 'white', padding: '15px', marginBottom: '12px', borderRadius: '6px', borderLeft: '5px solid #3b82f6', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <Link href="/equipe" style={{ color: '#1e293b', textDecoration: 'none', fontWeight: 'bold', display: 'block' }}>
           Ver Equipe
        </Link>
      </div>

      {/* Botão limpo para a pasta Disciplina */}
      <div style={{ backgroundColor: 'white', padding: '15px', marginBottom: '12px', borderRadius: '6px', borderLeft: '5px solid #3b82f6', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <Link href="/disciplina" style={{ color: '#1e293b', textDecoration: 'none', fontWeight: 'bold', display: 'block' }}>
           Ver Disciplinas
        </Link>
      </div>
    </aside>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f5f7fa', color: '#333', margin: 0, padding: 0, minHeight: '100vh' }}>
        
        {/* TOPO DO SITE */}
        <header style={{ backgroundColor: '#1e293b', color: 'white', padding: '20px', textAlign: 'center' }}>
          <h1>Portal Acadêmico</h1>
          <p>Navegação Estruturada e Semântica</p>
        </header>

        {/* MENU SUPERIOR */}
        <nav style={{ backgroundColor: '#334155', padding: '10px', textAlign: 'center' }}>
          <Link href="/" style={{ color: 'white', margin: '0 15px', textDecoration: 'none', fontWeight: 'bold' }}>Início (Login)</Link>
          <Link href="/projeto" style={{ color: 'white', margin: '0 15px', textDecoration: 'none', fontWeight: 'bold' }}>Projetos</Link>
          <Link href="/equipe" style={{ color: 'white', margin: '0 15px', textDecoration: 'none', fontWeight: 'bold' }}>Equipe</Link>
          <Link href="/disciplina" style={{ color: 'white', margin: '0 15px', textDecoration: 'none', fontWeight: 'bold' }}>Disciplinas</Link>
        </nav>

        {/* ESTRUTURA CENTRAL */}
        <div style={{ display: 'flex', flexWrap: 'wrap', maxWidth: '1200px', margin: '20px auto', padding: '0 15px', gap: '20px' }}>
          
          {/* O conteúdo dinâmico (Login, Projetos, etc.) renderiza aqui dentro de <main> */}
          <main style={{ flex: 3, backgroundColor: 'white', padding: '35px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            {children}
          </main>

          {/* Chamada da nossa Sidebar limpa */}
          <Sidebar />
        </div>

        <footer style={{ backgroundColor: '#1e293b', color: 'white', textAlign: 'center', padding: '15px', marginTop: '40px' }}>
          <p>&copy; 2026 - Painel Acadêmico Semântico.</p>
        </footer>
      </body>
    </html>
  );
}