
import React, { useState } from 'react'
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup } from "firebase/auth"

import { auth, googleProvider } from "../config/firebase"

const Auth = () => {




    const [isLogin, setLogin] = useState(true)

    const [authData, setAuthData] = useState({
        email: "",
        password: ""
    })


    const [message, setMessage] = useState("")
    const [error, setError] = useState("")


    const [user, SetUser] = useState()


    const handleChange = (field, e) => {
        setAuthData((prev) => {
            return {
                ...prev,
                [field]: e.target.value

            }
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        setMessage("")
        setError("")
        try {

            if (isLogin) {


                const result = await signInWithEmailAndPassword(auth, authData.email, authData.password)


                SetUser(result.user.email)
                setMessage("Login successful!")


            } else {
                const result = await createUserWithEmailAndPassword(auth, authData.email, authData.password)



                SetUser(result.user.email)
                setMessage("Registration successful!")



            }
        } catch (error) {
            setError("email or password is incorrect")

        }



    }

    const handleGoogleLogin = async () => {

        setMessage("")
        setError("")

        try {

            const result = await signInWithPopup(auth, googleProvider)

            SetUser(result.user.email)

            setMessage("Google Login Successful!")

        } catch (error) {

            console.log(error.code, error.message)

            setError("Google Sign In Failed")

        }
    }


    return (

        <>


            <form onSubmit={handleSubmit}>

                <h1>{isLogin ? "Login" : "register"}</h1>
                <br />

                <label htmlFor="email">Enter Email : </label>
                <input type="email" value={authData.email} onChange={(e) => handleChange("email", e)} />
                <br /><br />
                <label htmlFor="password">Enter Password : </label>
                <input type="password" value={authData.password} onChange={(e) => handleChange("password", e)} />
                <br /><br />

                <button type='submit'>{isLogin ? "login" : "register"}</button>

                <br /><br />


                <p style={{ color: "green" }}>{message}</p>
                <p style={{ color: "red" }}>{error}</p>

                <br /><br />

                <button type='button' onClick={() => setLogin(!isLogin)}>{isLogin ? "New User ? Register " : "already User ? login"}</button>
                <button type='button' onClick={handleGoogleLogin}>Sign In With Google</button>

            </form>



        </>
    )
}

export default Auth