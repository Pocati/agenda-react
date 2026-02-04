import { useSelector } from 'react-redux'
import { type RootState } from '../../store'
import Contato from '../../components/Contato'

const ListaDeContatos = () => {
    const { itens } = useSelector((state: RootState) => state.contatos as { itens: any[] })

    return (
        <main style={{ padding: '20px' }}>
            <h2>{itens.length} contato(s) na agenda</h2>
            <ul style={{ marginTop: '20px' }}>
                {itens.map((c) => (
                    <li key={c.id}>
                        <Contato contato={c} />
                    </li>
                ))}
            </ul>
        </main>
    )
}

export default ListaDeContatos