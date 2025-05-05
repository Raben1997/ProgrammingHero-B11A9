// import { createContext, StrictMode } from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from "react-router";
import { router } from './Router/Router.jsx';
import AuthProvider from './Provider/AuthProvider.jsx';
import { ToastContainer } from 'react-toastify';


// export const AuthContext = createContext();
// const a = 10;
// const contextValue = {
//   a,
// }

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      {/* <AuthContext.Provider value={contextValue}> */}
      <RouterProvider router={router} />
      {/* </AuthContext.Provider> */}
    </AuthProvider>
    <ToastContainer />
  </StrictMode>,
)