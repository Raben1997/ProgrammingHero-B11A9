import React, { createContext } from 'react';
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from '../firebase/firebase.config';
import { toast } from 'react-toastify';

export const ContextData = createContext();

const AuthProvider = ({ children }) => {


    const handleSignUp = (name, photourl, email, password, confirm_password, termcheck) => {
        // console.log(name,photourl,email,password,confirm_password,termcheck);

        createUserWithEmailAndPassword(auth, email, password)
            .then((result) => {
                console.log(result.user);
                const name = result.user?.displayName || "";
                toast.success(`${name} Your Account Created Successfully`);

            })
            .catch((error) => {
                toast.error(`${error.message && "Something Wrong Please Check"}`);
            });

    }





    const ContextValue = {
        handleSignUp
    }
    return <ContextData value={ContextValue}>{children}</ContextData>;
};

export default AuthProvider;