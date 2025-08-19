import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import CampoInput from '../CampoInput/CampoInput';
import IconeOpcoes from '../IconeOpcoes';
import ListaSuspensa from '../ListaSuspensa';
import './Formulario.css';


const Formulario = ({aoSalvarItem}) => {

    const [tipo, setTipo] = useState("")
    const [item, setItem] = useState("")
    const [preco, setPreco] = useState("")
    const [quantidade, setQuantidade] = useState("")  
    const [parcelas, setParcelas] = useState("")
    
    // Função que salva os dados do formulário
    function aoSubmeter(event) {
      event.preventDefault();
      aoSalvarItem({
          id: uuidv4(),
          tipo: tipo,
          item: item,
          preco: preco,
          quantidade: quantidade,
          parcelas: parcelas,
      });
      // Limpa os campos do formulário após o envio
      setTipo("");
      setItem("");
      setPreco("");
      setQuantidade("");
      setParcelas("");
}
    return (
        <form className='formulario' onSubmit={aoSubmeter}>
          <header className='cabecalho-form'>
            <h1 className='titulo'>Adicione um item </h1>
            <IconeOpcoes opcoes={['Adicionar Tipo']}/>
          </header>
          
          <div className='container-inputs'>
          
             <ListaSuspensa
              titulo='Tipo'
              obrigatoriedade={true}
              aoAlterado={valor => setTipo(valor)}
              valor={tipo}
              className="inputs"
             />
            
              <CampoInput 
                tipo='text'   
                titulo='Item' 
                placeholder='Digite o nome do item'
                obrigatoriedade={true}
                aoAlterado={valor => setItem(valor)}
                valor={item}
                className="inputs"
              />
            
              <CampoInput 
                tipo='number' 
                titulo='Preço' 
                placeholder='Digite o valor'
                obrigatoriedade={true}
                aoAlterado={valor => setPreco(valor)}
                valor={preco}
                formatar={true}
                className="inputs"
            />
          
              <CampoInput 
                tipo='number' 
                titulo='Quantidade' 
                placeholder='Digite a quantidade'
                obrigatoriedade={true}
                aoAlterado={valor => setQuantidade(valor)}
                valor={quantidade}
                className="inputs"
              />
            
              <CampoInput 
                tipo='number' 
                titulo='Parcelas' 
                placeholder='Digite a quant/ de parcelas'
                obrigatoriedade={false}  
                aoAlterado={valor => setParcelas(valor)}
                valor={parcelas}
                className="inputs"
            />
    
              <button type='submit' className='botao'>Adicionar</button>
            
          </div>
          
        </form>
    )
}

export default Formulario