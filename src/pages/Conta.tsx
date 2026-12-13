import { Center, SimpleGrid, Spinner, Text } from "@chakra-ui/react"
import { Link, Navigate, useParams } from "react-router-dom"
import { useContext, useEffect, useState } from "react"
import { api, Account } from "../api"
import CardInfo from "../components/CardInfo"
import { AppContext } from "../components/AppContext"

const Conta = () => {
    const [ userData, setUserData ] = useState<Account | null>(null)
    const { id } = useParams()
    const { user } = useContext(AppContext)

    useEffect(() => {
        const getData = async () => {
            const data = await api
            setUserData(data)
        }

        getData()
    }, [])

    const actualData = new Date()

    if (!user || id !== user.id) return <Navigate to='/' replace />
  
    return (
        <Center>
            <SimpleGrid columns={2} spacing={8} paddingTop={16}>
                {
                    userData === null ?
                    (  
                        <Center>
                            <Spinner size='xl' color='white'/>
                        </Center>
                    ) : 
                    (
                        <>
                            <CardInfo mainContent={`Bem vinda ${userData?.name}`} content={`${actualData.getDay()} / ${actualData.getMonth()} / ${actualData.getFullYear()} ${actualData.getHours()}:${actualData.getMinutes()}`} />
                            <CardInfo mainContent='Saldo' content={`R$ ${userData.balance}`}/>
                            <Link to='/infoconta'><Text color='white'>Informações da conta</Text></Link>
                        </>
                    )
                }
            </SimpleGrid>    
        </Center>
    )
}

export default Conta
