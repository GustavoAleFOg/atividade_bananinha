
import './App.css'
import Myname from './assets/components/Myname.jsx'
import Pessoa from './assets/components/Pessoa.jsx'

function App() {
 

  const url = "https://th.bing.com/th/id/OIP.eadGkCMnIAbVsPPk7xpmQgHaFf?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"

  const nome = "Bananinha"
  return (
      <div className="App">
         <h2>Trabalhando com Propriedades nos Componentes:</h2>
         
          <Myname nome={nome}/>
          

          <Pessoa
            foto={url}
            nome="Gustavo"
            idade="33"
            profissao="Nobre Docente" 
            habilidade="Full Stack"
            descricao="Sou um aluno, que frequento a etec de itanhaém cursando Desenvolvimento de sistemas, Gosto muito de estudar sobre essa área é pretendo me especializar nela!"
            cor="Amarelo"
            jogo="Star fox 64"
            filme="Eu sou a lenda"    
            lugar="Cavernas"
            lema="Sempre de o seu melhor em tudo! "     
            
            
          />
      </div>

  )
}

export default App
