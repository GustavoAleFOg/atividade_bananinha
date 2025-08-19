function Pessoa(props) {

    return(
     <div>
        <h2> Meu perfil Profissional  </h2>

        {/* Um figcaption para colocar um descrição na imagem  */}
        <figcaption>
        <img src={props.foto} alt={props.nome}/> 
        <figure>Imagem ilustrativa</figure>
        </figcaption>
        <h3>Nome: {props.nome}</h3>
        <p>Idade: {props.idade}</p>
        <p>Profissão: {props.profissao}</p>
        <p>Habilidade: {props.habilidade}</p>
        <p>Descrição pessoal: {props.descricao}</p>
        <p>cor favorita: {props.cor}</p>
        <p>Jogo preferido: {props.jogo}</p>
        <p>Filme favorito: {props.filme}</p>
        <p>Um lugar de escolha: {props.lugar}</p>
        <p>Um lema: {props.lema}</p>
    </div>  

    )
} 

export default Pessoa