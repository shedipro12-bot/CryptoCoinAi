import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from "react-router-dom"
import { Layout } from './components/layout-area/layout/layout'
import { store } from './redux/store'
import { Provider } from 'react-redux'



createRoot(document.getElementById('root')!).render(

  <StrictMode>

      <Provider store={store}>
    <BrowserRouter>
        <Layout />
    </BrowserRouter>
      </Provider>
  </StrictMode>,

)
