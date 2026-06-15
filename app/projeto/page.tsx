export default function ProjetoPage() {
  return (
    <section>
      <h2 style={{ color: '#1e293b', borderBottom: '2px solid #3b82f6', paddingBottom: '10px', marginBottom: '25px' }}>
         Projeto: Próteses Biônicas e Manufatura Aditiva
      </h2>

      {/* SEÇÃO 1 */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ color: '#1e293b', marginBottom: '12px' }}>1. O Papel da Impressão 3D: Personalização e Acessibilidade</h3>
        <p style={{ lineHeight: '1.6', color: '#334155' }}>
          Tradicionalmente, a fabricação de uma prótese convencional é um processo artesanal, demorado e extremamente caro. A impressão 3D (manufatura aditiva) subverteu esse modelo ao introduzir três pilares fundamentais:
        </p>
        <ul style={{ paddingLeft: '20px', lineHeight: '1.8', color: '#334155' }}>
          <li style={{ marginBottom: '10px' }}>
            <strong>Redução Drástica de Custos:</strong> Próteses mioelétricas tradicionais podem custar dezenas de milhares de dólares. Com a impressão 3D, utilizando polímeros de alta resistência (como ABS, PETG ou Filamento de Carbono) e resinas biocompatíveis, o custo de produção da estrutura física cai para uma fração desse valor.
          </li>
          <li style={{ marginBottom: '10px' }}>
            <strong>Design Sob Medida (Ultra-personalização):</strong> Cada corpo é único. Através de scanners 3D, a anatomia exata do membro residual do paciente é mapeada. O software de modelagem gera um encaixe perfeito (soquete), reduzindo dores e rejeição mecânica.
          </li>
          <li style={{ marginBottom: '10px' }}>
            <strong>Ciclo de Vida Adaptável (Especial para Crianças):</strong> Crianças em crescimento perdem próteses rapidamente. A impressão 3D permite atualizar e reimprimir partes do membro de forma rápida e barata, acompanhando o desenvolvimento do usuário.
          </li>
        </ul>
      </div>

      {/* SEÇÃO 2 */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ color: '#1e293b', marginBottom: '12px' }}>2. Controle por Impulsos Nervosos: A Interface Cérebro-Máquina</h3>
        <p style={{ lineHeight: '1.6', color: '#334155' }}>
          O grande salto da "prótese estática" ou "mecânica pura" para o membro biônico funcional é a capacidade de ler a intenção do usuário. Isso é feito captando os sinais elétricos que o cérebro envia para os músculos.
        </p>
        
        <h4 style={{ color: '#475569', marginBottom: '8px', marginTop: '15px' }}>Próteses Mioelétricas (Superficiais)</h4>
        <p style={{ lineHeight: '1.6', color: '#334155' }}>
          A abordagem mais comum e não invasiva utiliza sensores de EMG (Eletromiografia) posicionados na pele, sobre o membro residual.
        </p>
        <ul style={{ paddingLeft: '20px', lineHeight: '1.6', color: '#334155', marginBottom: '15px' }}>
          <li>Quando o paciente pensa em "fechar a mão", os músculos remanescentes do braço se contraem levemente.</li>
          <li>Os sensores captam essa microvoltagem na pele.</li>
          <li>Um microcontrolador (processador) dentro da prótese decodifica o padrão de sinal e aciona os servomotores correspondentes àquele movimento.</li>
        </ul>

        <h4 style={{ color: '#475569', marginBottom: '8px' }}>Interfaces Invasivas e TMR (Targeted Muscle Reinnervation)</h4>
        <p style={{ lineHeight: '1.6', color: '#334155' }}>
          Na fronteira da tecnologia médica avançada, destaca-se a Reinervação Muscular Direcionada (TMR).
        </p>
        <ul style={{ paddingLeft: '20px', lineHeight: '1.6', color: '#334155' }}>
          <li>Nessa cirurgia, os nervos que antes controlavam o membro amputado são redirecionados para um músculo saudável desativado (como o peitoral ou o bíceps).</li>
          <li>Quando o paciente pensa em mover os dedos, esse músculo alvo se contrai, gerando um sinal EMG muito mais forte e limpo, permitindo o controle de múltiplos dedos simultaneamente de forma intuitiva.</li>
        </ul>
      </div>

      {/* SEÇÃO 3 */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ color: '#1e293b', marginBottom: '12px' }}>3. Engenharia Interna: Componentes de um Membro Biônico Avançado</h3>
        <p style={{ lineHeight: '1.6', color: '#334155' }}>
          Para que o comando nervoso se transforme em movimento fluido, o membro impresso em 3D abriga um ecossistema de hardware e software que atua de forma integrada:
        </p>
        <ul style={{ paddingLeft: '20px', lineHeight: '1.8', color: '#334155' }}>
          <li style={{ marginBottom: '8px' }}>O processo começa nos <strong>Sensores EMG e Eletrodos</strong>, que ficam em contato com o corpo do usuário para captar toda a atividade elétrica dos músculos ou nervos remanescentes.</li>
          <li style={{ marginBottom: '8px' }}>Esses dados brutos são enviados diretamente para o <strong>Microcontrolador</strong>, que funciona como o "cérebro" da prótese. Ele processa os sinais analógicos, filtra os ruídos e traduz a intenção do usuário em comandos de movimento reais.</li>
          <li style={{ marginBottom: '8px' }}>Uma vez processado o comando, os <strong>Atuadores e Servomotores</strong> entram em ação. Esses motores compactos puxam cabos de alta resistência (como fios de Kevlar), simulando perfeitamente o comportamento dos tendões humanos para mover as articulações mecânicas.</li>
          <li style={{ marginBottom: '8px' }}>Por fim, para garantir precisão, o sistema conta com <strong>Sensores de Feedback Háptico</strong>. Instalados nas pontas dos dedos biônicos, eles medem a pressão do toque e enviam pequenos estímulos táteis de volta à pele do usuário, permitindo que ele sinta a força do aperto e não quebre um objeto frágil, por exemplo.</li>
        </ul>
      </div>

      {/* SEÇÃO 4 */}
      <div style={{ marginBottom: '35px' }}>
        <h3 style={{ color: '#1e293b', marginBottom: '12px' }}>4. Desafios Atuais e o Futuro da Tecnologia</h3>
        <p style={{ lineHeight: '1.6', color: '#334155' }}>
          Apesar do avanço extraordinário, a área ainda enfrenta barreiras que definem a linha de pesquisa atual:
        </p>
        <ul style={{ paddingLeft: '20px', lineHeight: '1.8', color: '#334155' }}>
          <li style={{ marginBottom: '8px' }}>
            <strong>O Desafio do Processamento de Sinais:</strong> Sinais musculares superficiais sofrem muita interferência (suor, deslocamento do sensor). O uso de Inteligência Artificial (Machine Learning) embutida está sendo implementado para que a prótese "aprenda" o padrão de sinal específico daquele usuário, tornando os movimentos mais fluidos e menos cansativos.
          </li>
          <li style={{ marginBottom: '8px' }}>
            <strong>Durabilidade vs. Peso:</strong> Encontrar o equilíbrio entre materiais leves (para não exaurir o paciente) e robustos o suficiente para o impacto do dia a dia.
          </li>
          <li style={{ marginBottom: '8px' }}>
            <strong>A Próxima Fronteira: Integração Óssea (Osteointegração):</strong> Em vez de soquetes de encaixe, a prótese é parafusada diretamente no osso do paciente, combinando a engenharia de materiais biocompatíveis impressos em titânio 3D com a robótica.
          </li>
        </ul>
      </div>

      {/* CONCLUSÃO */}
      <div style={{ backgroundColor: '#f8fafc', padding: '20px', borderRadius: '6px', borderLeft: '4px solid #22c55e' }}>
        <h3 style={{ color: '#1e293b', marginTop: 0, marginBottom: '10px' }}>Conclusão</h3>
        <p style={{ lineHeight: '1.6', color: '#334155', margin: 0 }}>
          A convergência entre a acessibilidade da impressão 3D e a sofisticação da engenharia neural democratizou o acesso à autonomia. Coletivos de código aberto (como o projeto e-NABLE) e startups de biotecnologia provaram que a alta tecnologia médica não precisa ser um privilégio restrito. O futuro da biônica aponta para membros que não apenas imitam a biologia humana, mas se integram a ela de forma tão profunda que a barreira entre o usuário e a máquina deixa de existir.
        </p>
      </div>
    </section>
  );
}