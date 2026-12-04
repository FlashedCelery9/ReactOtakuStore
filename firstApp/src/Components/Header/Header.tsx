import logo from "../../assets/logo.svg";
import "./Header.css";
import LoginComponent from "../forms/AunteficationForm/Login.tsx";
import {useContext, useState} from "react";
import RegisterForm from "../forms/AunteficationForm/Register.tsx";
import {AuthContext} from "../../context/AuthContext.ts";
import { getApiErrorMessage } from "../../apiError.ts";

function Header(){
    const [showComponent, setShowComponent] = useState(false);
    const [showRegisterComponent, setShowRegisterComponent] = useState(false);
    const [logoutError, setLogoutError] = useState<string | null>(null);
    const context = useContext(AuthContext);
    if(!context) throw new Error("No auth context.");
    const auth = context;

    async function handleLogout() {
        setLogoutError(null);
        try {
            await auth.logout();
        } catch (error) {
            setLogoutError(getApiErrorMessage(error, "Не вдалося вийти. Спробуйте ще раз."));
        }
    }

    return (
        <>
            <header className="App-header">
                <div className="flex">
                    <img className="navLogo" src={logo} alt="OtakuStore"/>
                    <ul className="navMenu flex w-full items-center">
                        <li><a href="#shop">Shop</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#contacts">Contacts</a></li>

                        <div className="navMenu flex w-full items-center">
                            {context.isLoading ? null : context.isAuthenticated ? (
                                <>
                                    <li><span>{context.currentUser?.email}</span></li>
                                    <li className="ml-4 mr-4">
                                        <button
                                            className="hover:cursor-pointer hover:text-white"
                                            onClick={() => void handleLogout()}
                                        >
                                            Logout
                                        </button>
                                    </li>
                                    {logoutError && <li role="alert" className="text-sm text-rose-300">{logoutError}</li>}
                                </>
                            ) : (
                                <>
                                    <li className="ml-auto">
                                        <button className="hover:cursor-pointer hover:text-white" onClick={() => setShowComponent(true)}>
                                            Login
                                        </button>
                                    </li>
                                    <li className="ml-4 mr-4">
                                        <button className="hover:cursor-pointer hover:text-white" onClick={() => setShowRegisterComponent(true)}>
                                            Register
                                        </button>
                                    </li>
                                </>
                            )}
                        </div>
                    </ul>
                </div>


            </header>
            <div className="menu-line"></div>
            <div className="shadow"></div>
            {showComponent && <LoginComponent setShowComponent={setShowComponent}></LoginComponent>}
            {showRegisterComponent && <RegisterForm setRegisterFormShow={setShowRegisterComponent}></RegisterForm>}
        </>
    )
}

export default Header;
