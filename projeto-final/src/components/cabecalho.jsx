function cabecalho(props) { // cria o componente e o props traz os dados enviados pelo app
  return (
    <header className="bg-blue-800 p-6 text-center text-white"> {/*  */}
      <h1 className="text-3xl font-bold">Países do Mundo</h1>
      <p>Procura um país e guarda os teus favoritos.</p>
      <p className="font-bold">Favoritos: {props.total}</p>
    </header>
  )
}

export default cabecalho