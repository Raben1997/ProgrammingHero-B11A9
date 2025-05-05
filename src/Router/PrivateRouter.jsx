import React, { useContext } from 'react';
import { Navigate } from 'react-router';
import { ContextData } from '../Provider/AuthProvider';

const PrivateRouter = ({ children }) => {

    const {user} = useContext(ContextData);

    if(!user){
        return <Navigate to={"/login"}></Navigate>
    }

    return children;
};

export default PrivateRouter;