import EstiloGlobal, { Container, Titulo } from './styles'
import ListaDeContatos from './containers/ListaDeContatos'
import Formulario from './containers/Formulario'

function App() {
    return (
        <>
            <EstiloGlobal />
            <Container>
                <Titulo>Agenda de Contatos
                    <span role="img" aria-label="agenda">📔</span>
                </Titulo>
                <Formulario />
                <ListaDeContatos />
            </Container>
        </>
    )
}

export default App