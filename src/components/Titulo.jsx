import foto from '../images/Pokebola-pokeball-png-0.png'
const Titulo = () => {
    return(
        <>
        <h1 style={{fontFamily: "Poppins, sans-serif", fontSize: "10rem", color: "black", marginLeft: "28rem", }} >Pokémon</h1>
    
        <img style={{height: "10rem"}} src={foto} alt="" />
        </>
    )

}

export default Titulo;

