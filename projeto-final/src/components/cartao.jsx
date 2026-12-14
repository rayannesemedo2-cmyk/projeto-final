function cartao(props) {
  const pais = props.pais

  let imagem
  if (pais.flags) {
    imagem = <img src={pais.flags.png} alt={'Bandeira de ' + pais.name} className="w-full" />
  }

  let textoBotao = 'Guardar'
  if (props.guardado) {
    textoBotao = 'Guardado'
  }

  return (
    <li className="rounded-xl border p-4">
      {imagem}
      <h2 className="text-xl font-bold">{pais.name}</h2>
      <p>Capital: {pais.capital}</p>
      <p>População: {pais.population}</p>
      <button
        type="button"
        aria-pressed={props.guardado}
        onClick={() => props.aoClicar(pais)}
        className="mt-2 rounded-xl bg-blue-800 p-2 text-white"
      >
        {textoBotao}
      </button>
    </li>
  )
}

export default cartao