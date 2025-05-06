import React, { createContext, useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, sendEmailVerification, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import { auth } from '../firebase/firebase.config';
import { toast } from 'react-toastify';
import Loading from '../component/Loading/Loading';

export const ContextData = createContext();


const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const handleSignUp = (name, photourl, email, password, confirm_password, termcheck, navigate) => {

        if (!name) {
            toast.error("Name is required.");
            return;
        } else if (!photourl) {
            toast.error("Photo URL is required.");
            return;
        } else if (!email) {
            toast.error("Email is required.");
            return;
        }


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
                    sendEmailVerification(user)
                        .then(() => {
                            toast.success(`${name} — Account created! Please check your email to verify.`);
                            setUser(result.user);
                            navigate("/");
                        })
                        .catch(() => {
                            toast.error("Verification email failed to send.");
                        });
                }).catch(() => {
                    toast.error("Account created but failed to update profile.");
                });
            })
            .catch((error) => {
                console.log(error.message);
                toast.error("Something went wrong. Please try again.");
            });
    }

    const handleSignIn = (email, password, navigate) => {

        if (!email) {
            toast.error("Email is required.");
            return;
        } else if (!password) {
            toast.error("Password is required.");
            return;
        }



        signInWithEmailAndPassword(auth, email, password)
            .then((result) => {
                // if (!result.user.emailVerified) {
                //     toast.success("Please verify your email to complete the login process.");
                // } else {
                //     toast.success(`${result.user.displayName || "User"} — Logged in successfully!`);
                //     setUser(result.user);
                //     navigate("/");
                // }
                toast.success(`${result.user.displayName || "User"} — Logged in successfully!`);
                setUser(result.user);
                navigate("/");
            })
            .catch((error) => {
                console.log(error.message);
                toast.error("Invalid Email and Password");
            });
    }

    const handleSignInWithGoogle = (navigate) => {
        const provider = new GoogleAuthProvider();
        signInWithPopup(auth, provider)
            .then((result) => {
                toast.success(`${result.user.displayName || "User"} — Logged in successfully!`);
                setUser(result.user);
                navigate("/");
            }).catch((error) => {
                console.log(error.message);
                toast.error("Something went wrong. Please try again.");
            });

    }

    const handleSignOut = (navigate) => {
        signOut(auth).then(() => {
            setUser(null);
            toast.success("Logged out successfully!");
            navigate("/");
        }).catch((error) => {
            console.log(error.message);
            toast.error("Something went wrong. Please try again.");
        });
    }

    const handleForgotPassword = (email) => {
        if (!email) {
            toast.error("Email is required.");
            return;
        }
        sendPasswordResetEmail(auth, email)
            .then(() => {
                toast.success("Password reset email sent. Please check your inbox.");
            })
            .catch((error) => {
                console.log(error.message);
                toast.error("Something went wrong. Please try again.");
            });

    }

    const handleUpdateProfile = (name, photourl, navigate) => {

        if(!name && !photourl){
            toast.error("Please provide at least name or photo URL.");
            return;
        }

        const newName = name ? name : auth.currentUser.displayName;
        const newPhotourl = photourl ? photourl : auth.currentUser.photourl;

        updateProfile(auth.currentUser, {
            displayName: newName, photoURL: newPhotourl,
        }).then(() => {
            toast.success("Profile updated successfully!");
            navigate("/my-profile");
        }).catch((error) => {
            console.log(error.message);
            toast.error("Something went wrong. Please try again.");
        });

    }


    const ContextValue = {
        handleSignUp,
        handleSignIn,
        handleSignInWithGoogle,
        handleSignOut,
        handleForgotPassword,
        handleUpdateProfile,
        user,
        setUser,
    }

    useEffect(() => {

        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });

        return () => {
            unsubscribe();
        }

    }, [])

    if (loading) {
        return <Loading></Loading>;
    }

    // console.log(user);


    return <ContextData value={ContextValue}>{children}</ContextData>;
};

export default AuthProvider;