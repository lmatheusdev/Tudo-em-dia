import './ListaSuspensa.css';

export default function ListaSuspensa({titulo, obrigatoriedade, aoAlterado, valor}) {

  const tiposDeGastos = [
    'Mercado',
    'Lazer',
    'Saúde',
    'Estudo',
    'Pets',
    'Investimento'
  ]
  
  return (
    <div className='lista-suspensa'>
      <label>{titulo}</label>
      <select
        required={obrigatoriedade}
        onChange={evento => aoAlterado(evento.target.value)}
        value={valor}
      >
        <option/>
       {tiposDeGastos.map((tipo) => <option key={tipo}>{tipo}</option>)}
      </select>
    </div>
  )
};