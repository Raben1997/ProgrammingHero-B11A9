import React, { createContext } from 'react';
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from '../firebase/firebase.config';
import { toast } from 'react-toastify';

export const ContextData = createContext();
 

const AuthProvider = ({ children }) => {


    const handleSignUp = (name, photourl, email, password, confirm_password, termcheck, navigate) => {
        
        if (password !== confirm_password) {
            toast.error("Password and Confirm Password do not match.");
            return;
        } else if (!/[A-Z]/.test(password)) {
            toast.error("Password must have at least one uppercase letter.");
            return;
        } else if (!/[a-z]/.test(password)) {
            toast.error("Password must have at least one lowercase letter.");
            return;
        } else if (password.length < 6) {
            toast.error("Password must be at least 6 characters long.");
            return;
        } else if (!termcheck) {
            toast.error("You must accept the terms and conditions.");
            return;
        }

        createUserWithEmailAndPassword(auth, email, password)
            .then((result) => {

                updateProfile(auth.currentUser, {
                    displayName: name,
                    photoURL: photourl
                }).then(() => {
                    toast.success(`${name} — Your account was created successfully!`);
                    console.log(result.user);
                    navigate("/");
                }).catch(() => {
                    toast.error("Account created but failed to update profile.");
                });

            })
            .catch((error) => {
                console.log(error);
                toast.error("Something went wrong. Please try again.");

            });



    }





    const ContextValue = {
        handleSignUp
    }
    return <ContextData value={ContextValue}>{children}</ContextData>;
};

export default AuthProvider;