import React,{createContext,useState,useMemo} from 'react'
import { ThemeProvider,createTheme } from '@mui/material/styles'
import {tokens} from '../theme.js/theme'

// eslint-disable-next-line react-refresh/only-export-components
export const ColorModeContext=createContext();

export const ColorModeProvider=({children})=>{
    const [mode,setMode]=useState('light');


    const colorMode=useMemo(()=>({
        toggleColorMode:()=>setMode(prev=> (prev==='light'?'dark':'light')),
    }),[])

    const theme=useMemo(()=>createTheme(tokens(mode)),[mode]);

    return(
        <ColorModeContext.Provider value={colorMode}>
            <ThemeProvider theme={theme}>{children}</ThemeProvider>
        </ColorModeContext.Provider>
    )
}