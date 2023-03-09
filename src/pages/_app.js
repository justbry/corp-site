import '@/styles/globals.css'
import {ThemeProvider, createTheme} from "@mui/material";

const theme = createTheme({
  palette: {
    primary: {
      main: "#0c5394"
    },
    white: {
      main: "#ffffff",
      contrastText: "#0c5394"
    }
  },
  typography : {
    h1 : {
      fontSize: '4rem'
    },
    h2 : {
      fontSize: '1.5rem'
    },
    h3 : {
      fontSize: '1.4rem'
    },
    navLink : {
      fontFamily: 'Roboto,Arial,sans-serif',
      paddingRight:'1rem',
    }
  }
});

export default function App({ Component, pageProps }) {
  return <ThemeProvider theme={theme}><Component {...pageProps} /></ThemeProvider>
}
