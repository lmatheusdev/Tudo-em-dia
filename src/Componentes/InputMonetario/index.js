import { NumericFormat } from 'react-number-format';

const InputMonetario = ({valor, aoAlterado}) => {
    return ( 
    <NumericFormat
      value={valor}
      placeholder='Digite o valor'
      onChange={evento => aoAlterado(evento.target.value)}
      prefix={'R$ '}
      decimalScale={2}
      decimalSeparator=','
      thousandsGroupStyle='thousand'
      thousandSeparator='.'
    />
  )
}

export default InputMonetario;
