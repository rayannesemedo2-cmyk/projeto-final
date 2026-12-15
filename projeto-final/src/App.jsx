import { useEffect, useState } from 'react' // usestate- memoria do componente useefect- acao ao abir a pagina
import Cabecalho from './components/cabecalho.jsx' // traz os componentes
import Cartao from './components/cartao.jsx'

const API = 'https://countries.dev' // endereço base do api  como fica igual e smpr esse usamos o const

function App() { // memoria para qunado muda  o ecrã atualizar oque estas escreto no campo de pesquisa
  const [texto, setTexto] = useState('')
  const [soFavoritos, setSoFavoritos] = useState(false) // false mostra todos tru so os favoritos
  const [paises, setPaises] = useState([]) // a lista dospaises que veio de api
  const [aCarregar, setACarregar] = useState(true)
  const [erro, setErro] = useState('')
  const [favoritos, setFavoritos] = useState([])
// vai buscar os paises no api
  async function buscarPaises(endereco) {
    setACarregar(true)
    setErro('')

    try {
      const resposta = await fetch(endereco) // awitespera o pedido

      if (resposta.status === 404) { // nao envcontrou nenhumk pais 
        setPaises([])
      } else if (!resposta.ok) {
        throw new Error('Erro na API')
      } else {
        const dados = await resposta.json()
        setPaises(dados)
      }
    } catch {
      setErro('Erro ao carrear. Verifica a inteernet.')
    } finally { // corre sempre com ou sem erro deixa de carregar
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
// troca entre todos e so favorito
  function mudarFiltro() {
    setSoFavoritos(!soFavoritos)
  }
// guiarda ou remove um pais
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
// decide o que mostrar texto de botaao e lista a mostrar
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
// oque aparece no site
  return (
    <div> {/* topo azul envia o numero dos favoritos*/}
      <Cabecalho total={favoritos.length} />

      <main className="p-4">  {/*conteudo interior p4 espaço interior*/}
        <form onSubmit={procurar} className="flex flex-wrap gap-2"> {/* flex kebra a linha em ecras pequenso*/}
          <label htmlFor="pesquisa">Procurar país:</label>
          <input
            id="pesquisa"
            type="text"
            value={texto}
            onChange={(evento) => setTexto(evento.target.value)}
            className="rounded-xl border p-2"
          />
          <button type="submit" className="rounded-xl bg-blue-800 p-2 text-white">  {/* envia o formulari8o*/}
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

export default App // permite que o main usa o app