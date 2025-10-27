import { useRef } from "react";
import { Button } from "../components/Button";
import { InputField } from "../components/InputField";
import { BACKEND_URL } from "../config";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export function Signup(){
    const usernameRef= useRef<HTMLInputElement> (null);
    const passwordRef= useRef<HTMLInputElement>(null);
    const navigate= useNavigate();
 
    async function signup(){
        const username=  usernameRef.current?.value;
        const password=  passwordRef.current?.value;

        await axios.post(BACKEND_URL + "/api/v1/signup",{
                username,
                password
        })
        navigate("/signin");
        alert("you have signed up")
    }
 
    return <div className="h-screen w-screen bg-slate-200 flex items-center justify-center ">
                <div className="bg-white min-h-48 min-w-48 rounded-xl p-8">
                    <h1 className="font-bold text-purple-600 pb-2">You can Signup here !</h1>

                    <InputField reference={usernameRef} placeholder="Username"/>
                    <div className=" pb-8">
                    <InputField reference={passwordRef} placeholder="Password"/>
                    </div>
                    <Button onClick={signup} variant="primary" text="Signup" fullWidth={true} loading={false}/>

                </div>
    </div>
}