import React, { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'
import { ChakraProvider, extendTheme, useColorMode } from '@chakra-ui/react'

const theme = extendTheme({ config: { initialColorMode: 'light', useSystemColorMode: false } })

function Root(){
  const { colorMode } = useColorMode()
  useEffect(()=>{ document.body.classList.toggle('dark', colorMode==='dark') },[colorMode])
  return <App/>
}

createRoot(document.getElementById('root')).render(
  <ChakraProvider theme={theme}>
    <Root />
  </ChakraProvider>
)
