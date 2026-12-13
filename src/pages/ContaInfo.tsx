import { Box, Text } from "@chakra-ui/react"
import { useContext } from 'react'
import { Link } from "react-router-dom"
import { AppContext } from '../components/AppContext'

const ContaInfo = () => { 
    const { user } = useContext(AppContext)

    return (
        <Box backgroundColor='white' borderRadius='25px' margin='25px' padding='25px'>
            <Text fontSize='3xl' fontWeight='bold'>Informações da conta</Text>
            <Text>Nome: {user?.name}</Text>
            <Text>Email: {user?.email}</Text>
            <Link to={`/conta/${user?.id}`}>Voltar para a conta</Link>
        </Box>
    )
}

export default ContaInfo
