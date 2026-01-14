import { useState } from "react"
import Home from "../home/Home";

function Login() {
  const [isLogged, setIsLogged] = useState<boolean>(false);

  return (
    <>
      {
        isLogged ? (
          <>
          <Home titulo="Login" texto="Seja bem-vindo(a) de volta!" />
          <button onClick={() => setIsLogged(!isLogged)}>{isLogged? "Logout" : "Login"}</button>
          </>
        ) : (
          <div>
            <h2>Login</h2>
            <button onClick={() => setIsLogged(!isLogged)}>{isLogged? "Logout" : "Login"}</button>
          </div>
        )
      }
    </>
  )
}

export default Login