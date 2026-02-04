import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import Contato from '../../models/contato'

type ContatosState = {
    itens: Contato[]
}

const initialState: ContatosState = {
    itens: [
        {
            id: 1,
            nomeCompleto: 'João da Silva',
            email: 'joaodasilva@teste.com',
            telefone: '11999999999'
        }
    ]
}

const contatosSlice = createSlice({
    name: 'contatos',
    initialState,
    reducers: {
        remover: (state, action: PayloadAction<number>) => {
            state.itens = state.itens.filter((c) => c.id !== action.payload)
        },
        adicionar: (state, action: PayloadAction<Omit<Contato, 'id'>>) => {
            const ultimoContato = state.itens[state.itens.length - 1]
            const novoContato = {
                ...action.payload,
                id: ultimoContato ? ultimoContato.id + 1 : 1
            }
            state.itens.push(novoContato)
        },
        editar: (state, action: PayloadAction<Contato>) => {
            const indexDoContato = state.itens.findIndex((c) => c.id === action.payload.id)
            if (indexDoContato >= 0) {
                state.itens[indexDoContato] = action.payload
            }
        }
    }
})

export const { adicionar, remover, editar } = contatosSlice.actions
export default contatosSlice.reducer