import { useState } from "react";
import { TfiMoreAlt } from "react-icons/tfi";
import "./IconeOpcoes.css";

export default function IconeOpcoes({opcoes ,aoClicarExcluir, aoTipoVisualizacao, aoMudarVisualizacao, listaVisualizacao }) {

  const [opcoesVisiveis, setOpcoesVisiveis] = useState(false);
 

  function aoMudar() {
    return setOpcoesVisiveis(!opcoesVisiveis);
  }

  return (
      <div className="container">
        <TfiMoreAlt 
          className="icone-opcoes" 
          onMouseOver={aoMudar}
        />
        <div 
          className={`
            opcoes
            ${opcoesVisiveis ? 'visivel' : ''}
            `}
          onMouseLeave={aoMudar}
        >
          {listaVisualizacao ? 
              <ul>
                <li onClick={() => aoTipoVisualizacao('tipo')}>Por Tipo</li>
                <li onClick={() => aoTipoVisualizacao('item')}>Por Item</li>
              </ul>
             :
            <ul>
              <li onClick={aoMudarVisualizacao}>{opcoes[0]}</li>
              <li onClick={aoClicarExcluir}>{opcoes[1]}</li>
            </ul>
          }
        </div>
      </div>
  );
}

