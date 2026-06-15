export default function DisciplinaPage() {
  return (
    <section>
      <h2> Grade de Disciplinas</h2>
      <ul style={{ marginTop: '20px', fontSize: '16px', lineHeight: '2', listStyleType: 'none', paddingLeft: 0 }}>
        <li style={{ marginBottom: '15px', padding: '10px', backgroundColor: '#f8fafc', borderRadius: '4px' }}>
          <strong>TICS I</strong> <br />
          <span style={{ color: '#64748b' }}>Professor: Alberto</span>
        </li>
        <li style={{ padding: '10px', backgroundColor: '#f8fafc', borderRadius: '4px' }}>
          <strong>Programação WEB I</strong> <br />
          <span style={{ color: '#64748b' }}>Professor: Alberto</span>
        </li>
      </ul>
    </section>
  );
}