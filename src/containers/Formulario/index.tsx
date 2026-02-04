import { useState, type FormEvent } from 'react'
import { useDispatch } from 'react-redux'
import { adicionar } from '../../store/reducers/contatos'
import * as S from '../../styles/form'

const Formulario = () => {
    const dispatch = useDispatch()

    // Estados locais para controlar o formulário
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [telefone, setTelefone] = useState('')

    const cadastrarContato = (evento: FormEvent) => {
        evento.preventDefault()

        // Disparando a ação para o Redux
        dispatch(adicionar({
            nomeCompleto: nome,
            email: email,
            telefone: telefone
        }))

        // Limpando os campos após adicionar
        setNome('')
        setEmail('')
        setTelefone('')
    }

    return (
        <S.Form onSubmit={cadastrarContato}>
            <h2>Novo Contato</h2>
            <S.Campo
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                type="text"
                placeholder="Nome Completo"
                required
            />
            <S.Campo
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="E-mail"
                required
            />
            <S.Campo
                value={telefone}
                onChange={(e) => setTelefone(e.target.value)}
                type="tel"
                placeholder="Telefone"
                required
            />
            <S.BotaoAdicionar type="submit">Adicionar à Agenda</S.BotaoAdicionar>
        </S.Form>
    )
}

export default Formulario