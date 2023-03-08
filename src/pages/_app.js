import '@/styles/globals.css'
import {ThemeProvider, createTheme} from "@mui/material";

const theme = createTheme({
  palette: {
    primary: {
      main: "#0c5394"
    }
  },
  typography : {
    h1 : {
      fontSize: '4rem'
    },
    h2 : {
      fontSize: '1.5rem'
    },
  }
});

export default function App({ Component, pageProps }) {
  return <ThemeProvider theme={theme}><Component {...pageProps} /></ThemeProvider>
}
