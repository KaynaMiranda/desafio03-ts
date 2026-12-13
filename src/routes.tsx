import { useContext } from "react"
import { Navigate, Route, Routes } from "react-router-dom"
import { AppContext } from "./components/AppContext"
import Conta from "./pages/Conta"
import ContaInfo from "./pages/ContaInfo"
import Home from "./pages/Home"

const MainRoutes = () => {
    const { user } = useContext(AppContext)

    return(
        <Routes>
            <Route path='/' element={user ? <Navigate to={`/conta/${user.id}`} replace /> : <Home />} />
            <Route path='/conta/:id' element={user ? <Conta /> : <Navigate to='/' replace />} />
            <Route path='/infoconta' element={user ? <ContaInfo /> : <Navigate to='/' replace />} />
        </Routes>
    )
}

export default MainRoutes
