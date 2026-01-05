import React, { useState, useEffect } from 'react';

const API_URL = 'https://api.sheety.co/51ac1b56a3ff6b998afa17828b5f2c93/teste/utilizadores';

function ApiTest() {
  const [utilizadores, setUtilizadores] = useState([]);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');

  const buscarUtilizadores = () => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        setUtilizadores(data.utilizadores || []);
      })
      .catch(err => console.error("Erro ao ler:", err));
  };

  useEffect(() => {
    buscarUtilizadores();
  }, []);

  const adicionarUtilizador = (e) => {
    e.preventDefault();
    
    // AJUSTE FINAL: A chave deve ser 'utilizadore' conforme a mensagem de erro do Sheety
    const body = {
      utilizadore: { 
        nome: nome,
        email: email
      }
    };

    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })
    .then(async res => {
      const responseData = await res.json();
      if (!res.ok) {
        console.error("Erro do Sheety:", responseData);
        alert("Erro ao gravar: " + (responseData.detail || "Verifique o console"));
        return;
      }
      // Sucesso
      setNome('');
      setEmail('');
      buscarUtilizadores(); 
    })
    .catch(err => console.error("Erro na requisição:", err));
  };

  const eliminarUtilizador = (id) => {
    fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    })
    .then(res => {
      if(res.ok) buscarUtilizadores();
    })
    .catch(err => console.error("Erro ao eliminar:", err));
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px', borderRadius: '8px' }}>
      <h2>Testar API Google Sheets (CRUD)</h2>
      <form onSubmit={adicionarUtilizador} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input 
          placeholder="Nome" 
          value={nome} 
          onChange={(e) => setNome(e.target.value)} 
          required 
          style={{ padding: '8px' }}
        />
        <input 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
          style={{ padding: '8px' }}
        />
        <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px' }}>
          Gravar na Planilha
        </button>
      </form>

      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f4f4f4' }}>
            <th>ID</th>
            <th>Nome</th>
            <th>Email</th>
            <th>Ação</th>
          </tr>
        </thead>
        <tbody>
          {utilizadores.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.nome}</td>
              <td>{user.email}</td>
              <td style={{ textAlign: 'center' }}>
                <button 
                  onClick={() => eliminarUtilizador(user.id)} 
                  style={{ color: 'white', backgroundColor: 'red', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
          {utilizadores.length === 0 && (
            <tr>
              <td colSpan="4" style={{ textAlign: 'center' }}>Nenhum dado encontrado</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ApiTest;