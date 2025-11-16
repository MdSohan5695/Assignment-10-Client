import React, { use } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Navigate } from 'react-router';
import Loading from '../Components/Loading';

const PrivateRouter = ({children}) => {
    const {user,loading} = use(AuthContext);
    console.log(user,loading);
    if(loading){
        return <Loading></Loading>
    }
    if(!user){
        return <Navigate to="/login"></Navigate>
    }

    return children;
    
};

export default PrivateRouter;