import styled, { createGlobalStyle } from 'styled-components'

export const EstiloGlobal = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Montserrat:wght@700&display=swap');

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Montserrat', sans-serif;
    list-style: none;
  }

  body {
    background-color: #f5f5f5;
    padding: 40px;
    font-family: 'Inter', sans-serif;
  }
`
export const Container = styled.div`
  max-width: 800px;
  width: 100%;
  margin: 0 auto;
`

export const Titulo = styled.h1`
  text-align: center;
  margin-bottom: 24px;
`

export default EstiloGlobal