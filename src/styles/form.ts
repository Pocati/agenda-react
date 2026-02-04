import styled from 'styled-components'

export const Form = styled.form`
  background-color: #eee;
  padding: 24px;
  margin-bottom: 40px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`

export const Campo = styled.input`
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
`

export const BotaoAdicionar = styled.button`
  background-color: #2ecc71;
  color: white;
  font-weight: bold;
  padding: 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background-color: #27ae60;
  }
`