import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { remover, editar } from '../../store/reducers/contatos'
import type ContatoClass from '../../models/contato'
import * as S from './styles'

type Props = {
    contato: ContatoClass
}

const Contato = ({ contato }: Props) => {
    const dispatch = useDispatch()

    // Estado para saber se estamos em modo de visualização ou edição
    const [estaEditando, setEstaEditando] = useState(false)

    // Estados locais para armazenar as alterações temporárias
    const [nome, setNome] = useState(contato.nomeCompleto)
    const [email, setEmail] = useState(contato.email)
    const [telefone, setTelefone] = useState(contato.telefone)

    // Sincroniza os campos caso o contato mude externamente
    useEffect(() => {
        if (contato) {
            setNome(contato.nomeCompleto)
            setEmail(contato.email)
            setTelefone(contato.telefone)
        }
    }, [contato])

    const cancelarEdicao = () => {
        setEstaEditando(false)
        setNome(contato.nomeCompleto) // Volta ao valor original
        setEmail(contato.email)
        setTelefone(contato.telefone)
    }

    const salvar = () => {
        dispatch(editar({
            id: contato.id,
            nomeCompleto: nome,
            email,
            telefone
        }))
        setEstaEditando(false)
    }

    return (
        <S.Card>
            <S.Info>
                {estaEditando ? (
                    <>
                        <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} />
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                        <input type="tel" value={telefone} onChange={(e) => setTelefone(e.target.value)} />
                    </>
                ) : (
                    <>
                        <S.Nome>{contato.nomeCompleto}</S.Nome>
                        <S.Detalhe>E-mail: {contato.email}</S.Detalhe>
                        <S.Detalhe>Telefone: {contato.telefone}</S.Detalhe>
                    </>
                )}
            </S.Info>
            <div>
                {estaEditando ? (
                    <>
                        <S.Botao onClick={salvar} style={{ backgroundColor: '#2ecc71' }}>Salvar</S.Botao>
                        <S.Botao $variant="danger" onClick={cancelarEdicao}>Cancelar</S.Botao>
                    </>
                ) : (
                    <>
                        <S.Botao onClick={() => setEstaEditando(true)}>Editar</S.Botao>
                        <S.Botao $variant="danger" onClick={() => dispatch(remover(contato.id))}>
                            Excluir
                        </S.Botao>
                    </>
                )}
            </div>
        </S.Card>
    )
}

export default Contato