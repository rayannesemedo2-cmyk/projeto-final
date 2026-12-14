import { useEffect, useState } from 'react'
import Cabecalho from './components/cabecalho.jsx'
import Cartao from './components/cartao.jsx'

const API = 'https://countries.dev'

function App() {
  const [texto, setTexto] = useState('')
  const [soFavoritos, setSoFavoritos] = useState(false)
  const [paises, setPaises] = useState([])
  const [aCarregar, setACarregar] = useState(true)
  const [erro, setErro] = useState('')
  const [favoritos, setFavoritos] = useState([])

  async function buscarPaises(endereco) {
    setACarregar(true)
    setErro('')

    try {
      const resposta = await fetch(endereco)

      if (resposta.status === 404) {
        setPaises([])
      } else if (!resposta.ok) {
        throw new Error('Erro na API')
      } else {
        const dados = await resposta.json()
        setPaises(dados)
      }
    } catch {
      setErro('Erro ao carrear. Verifica a inteernet.')
    } finally {
      setACarregar(false)
    }
  }

  useEffect(() => {
    buscarPaises(API + '/region/africa')
  }, [])

  function procurar(evento) {
    evento.preventDefault()
    setSoFavoritos(false)

    if (texto === '') {
      buscarPaises(API + '/region/africa')
    } else {
      buscarPaises(API + '/name/' + encodeURIComponent(texto))
    }
  }

  function mudarFiltro() {
    setSoFavoritos(!soFavoritos)
  }

  function estaGuardado(pais) {
    return favoritos.some((favorito) => favorito.alpha3Code === pais.alpha3Code)
  }

  function guardar(pais) {
    if (estaGuardado(pais)) {
      setFavoritos(favoritos.filter((favorito) => favorito.alpha3Code !== pais.alpha3Code))
    } else {
      setFavoritos([...favoritos, pais])
    }
  }

  let textoBotao = 'Só favoritos'
  let lista = paises
  if (soFavoritos) {
    textoBotao = 'Mostrar todos'
    lista = favoritos
  }

  let conteudo
  if (aCarregar && !soFavoritos) {
    conteudo = <p>A carregar...</p>
  } else if (erro !== '' && !soFavoritos) {
    conteudo = <p>{erro}</p>
  } else if (lista.length === 0) {
    conteudo = <p>Sem resultados.</p>
  } else {
    conteudo = (
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {lista.map((pais) => (
          <Cartao
            key={pais.alpha3Code}
            pais={pais}
            guardado={estaGuardado(pais)}
            aoClicar={guardar}
          />
        ))}
      </ul>
    )
  }

  return (
    <div>
      <Cabecalho total={favoritos.length} />

      <main className="p-4">
        <form onSubmit={procurar} className="flex flex-wrap gap-2">
          <label htmlFor="pesquisa">Procurar país:</label>
          <input
            id="pesquisa"
            type="text"
            value={texto}
            onChange={(evento) => setTexto(evento.target.value)}
            className="rounded-xl border p-2"
          />
          <button type="submit" className="rounded-xl bg-blue-800 p-2 text-white">
            Procurar
          </button>
          <button type="button" onClick={mudarFiltro} className="rounded-xl border p-2">
            {textoBotao}
          </button>
        </form>

        <div className="mt-4">{conteudo}</div>
      </main>

      <footer className="p-4 text-center">Dados: countries.dev</footer>
    </div>
  )
}

export default App