import React from 'react'
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

const Login = () => {

    const { setShowUserLogin, setUser, setToken, axios, navigate, backendUrl } = useAppContext()

    const [state, setState] = React.useState("login");
    const switchMode = (next) => {
        // Reset form fields when mode changes to prevent stale credentials leaking across tabs.
        setState(next);
        setName('');
        setEmail('');
        setPassword('');
    };
    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");

    const onSubmitHandler = async (event) => {
        try {
            event.preventDefault();
            // One endpoint pattern keeps login/register flows consistent and easy to maintain.

            const { data } = await axios.post(backendUrl + `/api/user/${state}`, {
                name, email, password
            });

            if (data.success) {
                // Store user data and token if provided
                setUser(data.user)

                // Store token in sessionStorage if provided by backend
                if (data.token) {
                    setToken(data.token)
                    axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
                }

                setShowUserLogin(false)
                navigate('/')
                toast.success(`${state === 'login' ? 'Logged in' : 'Account created'} successfully!`)
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            console.error('Login error:', error)
            const errorMessage = typeof error.response?.data === 'string' ? error.response.data : (error.response?.data?.message || error.message);
            toast.error(errorMessage);
        }
    }

    return (
        <div onClick={() => setShowUserLogin(false)} className='fixed top-0 bottom-0 left-0 right-0 z-30 flex items-center text-sm text-gray-600 bg-black/50'>

            <form onSubmit={onSubmitHandler} onClick={(e) => e.stopPropagation()} className="flex flex-col gap-4 m-auto items-start p-8 py-12 w-80 sm:w-[352px] rounded-lg shadow-xl border border-gray-200 bg-white">
                <p className="text-2xl font-medium m-auto">
                    <span className="text-primary">User</span> {state === "login" ? "Login" : "Sign Up"}
                </p>
                {state === "register" && (
                    <div className="w-full">
                        <p>Name</p>
                        <input onChange={(e) => setName(e.target.value)} value={name} placeholder="type here" className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary" type="text" required />
                    </div>
                )}
                <div className="w-full ">
                    <p>Email</p>
                    <input onChange={(e) => setEmail(e.target.value)} value={email} placeholder="type here" className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary" type="email" required />
                </div>
                <div className="w-full ">
                    <p>Password</p>
                    <input onChange={(e) => setPassword(e.target.value)} value={password} placeholder="type here" className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary" type="password" required />
                </div>
                {state === "register" ? (
                    <p>
                        Already have account? <span onClick={() => switchMode("login")} className="text-primary cursor-pointer">click here</span>
                    </p>
                ) : (
                    <p>
                        Create an account? <span onClick={() => switchMode("register")} className="text-primary cursor-pointer">click here</span>
                    </p>
                )}
                <button className="bg-primary hover:bg-primary-dull transition-all text-white w-full py-2 rounded-md cursor-pointer">
                    {state === "register" ? "Create Account" : "Login"}
                </button>
            </form>
        </div>
    )
}

export default Login
