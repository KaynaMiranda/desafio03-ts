import { Box, Center, Input } from "@chakra-ui/react";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../components/AppContext";
import { Card } from "../components/Card";
import DButton from "../components/DButton";

const Home = () => {
    const [ email, setEmail ] = useState<string>('')
    const [ password, setPassword ] = useState<string>('')
    const { signIn } = useContext(AppContext)
    const navigate = useNavigate()

    const validateUser = async () => {
        const user = await signIn(email, password)

        if (!user) {
            return alert('Email ou senha inválidos')
        }

        navigate(`/conta/${user.id}`)
    }
  
    return (
        <Box padding="25px">
            <Card>
                <Center>
                    <h1>Faça o login</h1>
                </Center>
                <Input placeholder="email" value={email} onChange={(event) => setEmail(event.target.value)} />
                <Input placeholder="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
                <Center>
                    <DButton
                        onClick={validateUser}
                    />
                </Center>
            </Card>
        </Box>
    );
}

export default Home;
