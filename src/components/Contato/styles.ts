import styled from 'styled-components'

export const Card = styled.div`
  background-color: #fff;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`

export const Nome = styled.span`
  font-weight: bold;
  font-size: 1.1em;
`

export const Detalhe = styled.span`
  color: #666;
  font-size: 0.9em;
`

export const Botao = styled.button<{ $variant?: 'danger' }>`
  background-color: ${(props) => (props.$variant === 'danger' ? '#e74c3c' : '#3498db')};
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 4px;
  cursor: pointer;
  margin-left: 8px;

  &:hover {
    filter: brightness(0.9);
  }
`