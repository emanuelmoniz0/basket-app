import { useState } from "react";
import { useApp } from "../contexts/AppContext";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  /* Puxa as informações do utilizador logado e as funções de ligar à base de dados */
  const { user, logout, fetchAllData, API_BASE } = useApp();
  const navigate = useNavigate();

  /* Cria espaços na memória para editar os dados do perfil */
  const [newName, setNewName] = useState(user?.nome || ""); 
  const [newEmail, setNewEmail] = useState(user?.email || "");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  /* Controla o estado de "carregamento" para desativar botões durante o envio */
  const [isUpdating, setIsUpdating] = useState(false);

  /* Se ninguém estiver logado, mostra apenas um aviso */
  if (!user) return <div className="container" style={{textAlign: 'center', marginTop: '50px'}}><h2>Inicie sessão para ver o perfil.</h2></div>;

  /* Função que verifica se a password atual digitada está correta antes de qualquer mudança */
  const validateOldPass = () => {
    if (!oldPassword) {
      alert("Insira a password atual para autorizar.");
      return false;
    }
    if (String(oldPassword) !== String(user.password)) {
      alert("A password atual está incorreta!");
      return false;
    }
    return true;
  };

  /* Função para enviar as novas informações (nome, email ou senha) para o servidor */
  const updateData = async (updatedFields) => {
    if (!validateOldPass()) return;
    setIsUpdating(true);

    try {
      /* Cria o endereço específico do utilizador na API com um código de tempo para evitar erros de memória */
      const API_URL = `${API_BASE}/users/${user.id}?t=${new Date().getTime()}`;
      
      const res = await fetch(API_URL, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user: updatedFields }) 
      });

      if (res.ok) {
        alert("Dados atualizados com sucesso! Por segurança, faça login novamente.");
        
        /* Limpa a sessão e obriga o site a ler os dados novos do servidor */
        logout(); 
        await fetchAllData(); 
        navigate("/login");
      } else {
        alert("Erro ao atualizar. Verifique a ligação com o servidor.");
      }
    } catch (err) {
      alert("Erro de rede ao tentar atualizar.");
    } finally {
      setIsUpdating(false);
    }
  };

  /* Função para apagar permanentemente a conta do utilizador */
  const handleDelete = async () => {
    if (!validateOldPass()) return;
    if (!window.confirm("ATENÇÃO: Deseja eliminar a sua conta permanentemente?")) return;

    setIsUpdating(true);
    try {
      const res = await fetch(`${API_BASE}/users/${user.id}`, {
        method: 'DELETE'
      });

      if (res.ok) {
        alert("Conta eliminada com sucesso.");
        logout();
        await fetchAllData();
        navigate("/");
      } else {
        alert("Erro ao eliminar conta.");
      }
    } catch (err) {
      alert("Erro de ligação ao tentar eliminar.");
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="auth-wrapper center-layout" style={{ flexDirection: 'column', gap: '30px', padding: '40px 20px' }}>
      <div className="auth-card profile-card">
        <h1>Perfil de {user.nome}</h1>

        /* Área amarela para confirmar a identidade antes de editar */
        <div className="section-pass-validation" style={{background: '#fff3cd', padding: '15px', borderRadius: '8px', marginBottom: '20px'}}>
          <label style={{color: '#856404', fontWeight: 'bold', display: 'block', marginBottom: '5px'}}>
            Confirmar Identidade (Password Atual):
          </label>
          <input 
            type="password" 
            className="input-profile"
            style={{width: '100%', padding: '8px', border: '1px solid #ebccd1'}}
            value={oldPassword} 
            onChange={(e) => setOldPassword(e.target.value)} 
          />
        </div>

        /* Campo para mudar o Nome */
        <div className="profile-section" style={{marginBottom: '15px'}}>
          <label style={{display: 'block', marginBottom: '5px'}}>Nome</label>
          <div className="input-group-row" style={{display: 'flex', gap: '10px'}}>
            <input type="text" className="input-profile" style={{flex: 1, padding: '8px'}} value={newName} onChange={e => setNewName(e.target.value)} />
            <button className="btn-auth-profile" disabled={isUpdating} onClick={() => updateData({ nome: newName })}>
              {isUpdating ? "..." : "Salvar"}
            </button>
          </div>
        </div>

        /* Campo para mudar o Email */
        <div className="profile-section" style={{marginBottom: '15px'}}>
          <label style={{display: 'block', marginBottom: '5px'}}>Email</label>
          <div className="input-group-row" style={{display: 'flex', gap: '10px'}}>
            <input type="email" className="input-profile" style={{flex: 1, padding: '8px'}} value={newEmail} onChange={e => setNewEmail(e.target.value)} />
            <button className="btn-auth-profile" disabled={isUpdating} onClick={() => updateData({ email: newEmail })}>
              {isUpdating ? "..." : "Salvar"}
            </button>
          </div>
        </div>

        /* Campo para mudar a Password */
        <div className="profile-section" style={{marginBottom: '25px'}}>
          <label style={{display: 'block', marginBottom: '5px'}}>Nova Password</label>
          <div className="input-group-row" style={{display: 'flex', gap: '10px'}}>
            <input type="password" className="input-profile" style={{flex: 1, padding: '8px'}} value={newPassword} onChange={e => setNewPassword(e.target.value)} />
            <button className="btn-auth-profile" disabled={isUpdating} onClick={() => {
              if (newPassword.length < 4) return alert("A password deve ter pelo menos 4 caracteres.");
              updateData({ password: newPassword });
            }}>Mudar</button>
          </div>
        </div>

        /* Zona de perigo para apagar a conta */
        <div className="danger-zone" style={{borderTop: '1px dashed #ccc', paddingTop: '20px'}}>
          <button onClick={handleDelete} className="btn-delete-profile" style={{width: '100%', padding: '12px', backgroundColor: '#d9534f', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer'}}>
            ELIMINAR MINHA CONTA
          </button>
        </div>
      </div>
    </div>
  );
}