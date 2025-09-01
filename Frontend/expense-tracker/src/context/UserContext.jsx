import React,  { createContext, useState } from "react"

export const UserContext = createContext();

const UserProvider = ({children}) => {
    const [user, setUser] = useState(null);

    //funtiion to update user
    const updateUser = (userData) => {
        setUser(userData);
    };

    //funtion to clear data
    const clearUser = () => {
        setUser(null);
    };

    return(
        <UserContext.Provider
          value = {{
                user,
                updateUser,
                clearUser,
            }}
            >
            {children}
        </UserContext.Provider>
    );
}


export default UserProvider;