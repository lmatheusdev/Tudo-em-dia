import InputMonetario from '../InputMonetario'
import './CampoInput.css'


const CampoInput = ({titulo, tipo, placeholder, obrigatoriedade, aoAlterado, valor, formatar = false}) => {

    

    return (
        <span className='campoInput'>
            <label>{titulo}</label>
            {formatar ? (
                <InputMonetario valor={valor} aoAlterado={aoAlterado}/>
            ) : (
            <input 
                value={valor}
                type={tipo} 
                placeholder={placeholder}
                onChange={evento => aoAlterado(evento.target.value)} 
                required={obrigatoriedade}
            />)}
        </span>
    )
}

export default CampoInput