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
  const [delItemMemoria, setDelItemMemoria] = useState();

  useEffect(()=>{ // recupera os dados ao montar o componente
    const itensRecuperados = localStorage.getItem("itensSalvos")
    
    if (itensRecuperados) {
      setItens(JSON.parse(itensRecuperados))
    }
    
  },[]);

  useEffect(()=>{ // salva os dados no localStorage
    if (itens.length !== 0) { 
      
      // garante que os dados não sejam perdidos ao recarregar a página
      // ao recarregar o array itens vem vazio, sem essa condição ele zera o localStorage
      localStorage.setItem("itensSalvos", JSON.stringify(itens))
      
    }
  },[itens]);

  useEffect(()=>{ // apaga o item do LocalStorage ao clicar deletar
   if (delItemMemoria) {
    // recura os dados do localStorage e transforma em um array.
    const itensSalvos = JSON.parse(localStorage.getItem("itensSalvos")) 

    // retira o item que o usuário deletou e salva os itens restantes em uma variável temporária.
    const itensAposExclusao = itensSalvos.filter(item => item.id !== delItemMemoria)

    // deleta os dados do LocalStorage
    localStorage.removeItem("itensSalvos")

    // salva os dados sem o item que foi deletado
    localStorage.setItem("itensSalvos", JSON.stringify(itensAposExclusao))
   }
  },[delItemMemoria]);

   function aoExcluirItem(id) {
      console.log(itens)
      setItens(itens.filter(item => item.id !== id))
      setDelItemMemoria(id)
    };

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