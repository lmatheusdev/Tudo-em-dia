import { useState } from "react";
import { FaDeleteLeft } from "react-icons/fa6";
import IconeOpcoes from "../IconeOpcoes";
import "./ListaDeItens.css";

const ListaDeItens = ({itens, aoExcluirItem}) => {

    const resultado = itens.reduce((acumulador, atual) => {
        const preco = atual.preco.replace("R$","").replace(",",".");
        const valorItem = (Number(preco) * Number(atual.quantidade)) / Number(atual.parcelas)
        return acumulador + valorItem
    },0);

    const itensPorTipo =  itens.reduce((totalPorTipo, atual) => {
        if (totalPorTipo[atual.tipo]) {
          const preco = atual.preco.replace("R$","").replace(",",".");
          const soma = (Number(preco) * Number(atual.quantidade)) 
          totalPorTipo[atual.tipo] = Number(totalPorTipo[atual.tipo]) + soma ;
          return totalPorTipo;
        }
        totalPorTipo[atual.tipo] = [atual.preco.replace("R$","").replace(",",".")] * Number(atual.quantidade);
        return totalPorTipo
      },{})

    const [iconeExcluir, setIconeExcluir] = useState(false);
    const [listaVisualizacao, setListaVisualizacao] = useState(false);
    const [visualização, setVisualizacao] = useState('item')
    

    function aoIconeExcluir() {
      setIconeExcluir(!iconeExcluir)
      // Captura o clique na opção excluir.
      // Adiciona e remove o icone excluir
}

  function aoClicarVisualizacao() {
    setListaVisualizacao(!listaVisualizacao)
  }

  function aoTipoVisualizacao(tipo) {
    setVisualizacao(tipo)
    setListaVisualizacao(!listaVisualizacao)
  }

  return (
    <div className="lista-container">
      
      <header className="cabecalho-lista">
        <h1 className="titulo-lista">Lista de Itens</h1>

        <IconeOpcoes 
          aoClicarExcluir={aoIconeExcluir} 
          opcoes={['Tipo de visualização', 'Excluir']}
          aoTipoVisualizacao={aoTipoVisualizacao}
          aoMudarVisualizacao={aoClicarVisualizacao}
          listaVisualizacao={listaVisualizacao}
        />
      </header>
      

      <ul className="lista-itens">

        {(visualização === 'tipo') ? 
         
          Object.keys(itensPorTipo).map((tipo) => <li key={tipo}>{`${tipo} - 
          ${itensPorTipo[tipo].toLocaleString('pt-BR',{style: 'currency', currency: 'BRL'})}`}</li>)

           
          
        : itens.map((item) =>
          <li key={item.item}>

              {`${item.item} -
              ${(Number(item.preco.replace("R$","").replace(",",".")) * 
              Number(item.quantidade)).toLocaleString('pt-BR',{style: 'currency', 
              currency: 'BRL'})} em ${item.parcelas} parcelas `}

              <span className="icone-excluir" onClick={() => aoExcluirItem(item.id)}>
                {iconeExcluir ? <FaDeleteLeft/> : ''}
              </span>

          </li>
        )}

      </ul>
      <p 
        className="total">
          Valor Total: {resultado.toLocaleString('pt-BR',{style: 'currency', currency: 'BRL'})} 
      </p>
      
    </div>
  );   
}

export default ListaDeItens;