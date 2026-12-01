
import { useState } from 'react'
import './index.css'

function App() {
  const [entradas, setEntradas] = useState(3800)
  const [saidas, setSaidas] = useState(900)

  const [descricao, setDescricao] = useState('')
  const [valor, setValor] = useState('')
  const [tipo, setTipo] = useState('entrada')

  const [movimentacoes, setMovimentacoes] = useState([
    { nome: 'Salário', valor: 1800, tipo: 'entrada' },
    { nome: 'Lanche', valor: 50, tipo: 'saida' },
    { nome: 'Compras', valor: 500, tipo: 'saida' }
  ])

  const saldo = 2450 + entradas - 3800 + 900 - saidas

  function adicionarMovimentacao() {
    const valorNumerico = Number(valor)

    if (descricao.trim() === '' || valorNumerico <= 0) {
      alert('Digite uma descrição e um valor válido!')
      return
    }

    if (tipo === 'entrada') {
      setEntradas(entradas + valorNumerico)
    } else {
      setSaidas(saidas + valorNumerico)
    }

    setMovimentacoes([
      {
        nome: descricao,
        valor: valorNumerico,
        tipo: tipo
      },
      ...movimentacoes
    ])

    setDescricao('')
    setValor('')
  }

  function formatar(valor) {
    return valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    })
  }

  return (
    <div className="container">

      <h1>💰 Meu Financeiro</h1>
      <p>Controle seu dinheiro</p>

      <div className="saldo">
        <h3>Saldo disponível</h3>
        <h1>{formatar(saldo)}</h1>
      </div>

      <div className="resumo">

        <div className="entrada">
          <h3>Entradas</h3>
          <h2>{formatar(entradas)}</h2>
        </div>

        <div className="saida">
          <h3>Saídas</h3>
          <h2>{formatar(saidas)}</h2>
        </div>

      </div>

      <div className="adicionar">

        <h2>Nova movimentação</h2>

        <input
          type="text"
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />

        <input
          type="number"
          placeholder="Valor (R$)"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
        />

        <select
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
        >
          <option value="entrada">Entrada (+)</option>
          <option value="saida">Saída (-)</option>
        </select>

        <button onClick={adicionarMovimentacao}>
          Adicionar
        </button>

      </div>

      <div className="movimentacoes">

        <h2>Últimas movimentações</h2>

        {movimentacoes.map((item, index) => (
          <div className="item" key={index}>

            <span>{item.nome}</span>

            <strong className={
              item.tipo === 'entrada' ? 'verde' : 'vermelho'
            }>
              {item.tipo === 'entrada' ? '+' : '-'}
              {formatar(item.valor)}
            </strong>

          </div>
        ))}

      </div>

    </div>
  )
}

export default App
