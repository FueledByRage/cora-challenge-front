import './App.css'
import Logo from './assets/logo-full.svg'
import ArrowRight from './assets/arrow-right.svg'
import { useState } from 'react'
import { toast } from 'react-toastify'
import axios from 'axios'
import apiService from './axios';

function App() {

  const [name, setName] = useState("");
  const [cpf, setCPF] = useState("");
  const [referralCode, setReferralCode] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.warn("O campo Nome é obrigatório.", { style: { background: '#f59e0b', color: '#fff' } });
      return;
    }

    if (!cpf.trim()) {
      toast.warn("O campo CPF é obrigatório.", { style: { background: '#f59e0b', color: '#fff' } });
      return;
    }

    const body: Record<string, string> = { name, cpf: cpf.replace(/\D/g, '') };
    if (referralCode.trim()) {
      body.referralCode = referralCode;
    }

    try {
      await apiService.post("/accounts", body);
      toast.success("Conta criada com sucesso.", { style: { background: '#22c55e', color: '#fff' } });
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const status = err.response?.status;
        if (status === 400 || status === 409) {
          const message = status === 409
            ? "CPF já cadastrado."
            : "Dados inválidos. Verifique as informações e tente novamente.";
          toast.warn(message, { style: { background: '#f59e0b', color: '#fff' } });
        } else {
          toast.error("Erro no servidor. Tente novamente mais tarde.", { style: { background: '#ef4444', color: '#fff' } });
        }
      } else {
        toast.error("Erro inesperado. Tente novamente.", { style: { background: '#ef4444', color: '#fff' } });
      }
    }
  }

  return (
    <form onSubmit={onSubmit} id="login">
      <img src={Logo} alt="Cora" title="Cora" />

      <div className="account-form">
        <h2>Criar conta</h2>

        <div className="form-group">
          <label htmlFor="name">Nome:</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Nome do titular da conta"
          />
        </div>

        <div className="form-group">
          <label htmlFor="cpf">CPF:</label>
          <input
            type="text"
            id="cpf"
            value={cpf}
            onChange={e => setCPF(e.target.value)}
            placeholder="999.999.999-99"
          />
        </div>

        <div className="form-group">
          <label htmlFor="referralCode">Código de indicação:</label>
          <input
            type="text"
            id="referralCode"
            value={referralCode}
            onChange={e => setReferralCode(e.target.value)}
            placeholder="Digite o código de indicação"
          />
        </div>

        <div className="form-buttons">
          <button type="submit">
            Continuar
            <img src={ArrowRight} />
          </button>
        </div>
      </div>
    </form>
  )
}

export default App
