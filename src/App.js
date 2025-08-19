import { useEffect, useState } from 'react';
import Banner from "./Componentes/Banner/Banner";
import Formulario from "./Componentes/Formualario/Formulario";
import ListaDeItens from "./Componentes/ListaDeItens";
import Rodape from "./Componentes/Rodape/Rodape";

function App() {

  useEffect(()=>{
    console.log(`
      Melhorias:
      1) ativar e dasativar o botão de opções
      2) Reestruturar o CSS (se basesear mais em containers)
      3) Adicionar local storage (salvar os dados no navegador)
    `)
  },[]);

  const [itens, setItens] = useState([]);

   function aoExcluirItem(id) {
      setItens(itens.filter(item => item.id !== id))
    }

  return (
    <main>
      <header >
        <Banner/>
      </header>

      <section className="container-app">
        <Formulario 
          itens={itens}
          aoSalvarItem={item => {
            setItens([...itens, item]);
          }}
        />
        
        <ListaDeItens 
          itens={itens}
          aoExcluirItem={aoExcluirItem}
        />
      </section>

      <footer>
        <Rodape/>
      </footer>
    </main>
  );
}

export default App;