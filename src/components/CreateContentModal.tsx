import { useRef, useState } from "react";
import { Button } from "./Button";
import { CrossIcon } from "./CrossIcon";
import { InputField } from "./InputField";
import axios from "axios";
import { BACKEND_URL } from "../config";

enum ContentType {
    Youtube= "youtube",
    Twitter= "twitter "
}
export function CreateContentModal({open, onClose}){
    const [type, setType]= useState(ContentType.Youtube);
    const titleRef= useRef<HTMLInputElement>(null);
    const linkRef= useRef<HTMLInputElement>(null);


    function addContent(){
        const title= titleRef.current?.value;
        const link= linkRef.current?.value;

        axios.post(BACKEND_URL + "/api/v1/content",{
            title,
            link,
            type
        },{
            headers:{
                "Authorization": localStorage.getItem("token")
            }
        })
        onClose();
    }

    return <div>
        {open && <div>  <div className="w-screen h-screen fixed top-0 left-0 bg-slate-500 opacity-60 flex justify-center">
        
    </div>

    <div className="w-screen h-screen fixed top-0 left-0 bg-slate-500 opacity-60 flex justify-center">
        <div className="flex flex-col justify-center" >
            <span className="bg-white p-4 rounded opacity-100 border-2 border-gray-200">
            <div className="flex justify-end">
                <div onClick={onClose} className="cursor-pointer">
                <CrossIcon/>
                </div>
            </div>
            <div>
                <InputField reference={titleRef} placeholder="Title"/>
                <InputField reference={linkRef} placeholder="link"/>
                <div className="flex p-4 gap-2">
                    <Button text="Youtube" variant={type=== ContentType.Youtube ? "primary" : "secondary"} onClick={()=>{setType(ContentType.Youtube)}} />
                    <Button text="Twitter" variant={type=== ContentType.Twitter ? "primary" : "secondary"} onClick={()=>{setType(ContentType.Twitter)}} />
                </div>
                <div className="flex justify-center">
                <Button onClick={addContent} variant="primary" text="Submit" />  
                </div>
            </div>
            </span>
           
        </div>
    </div>

    
    </div>}
    </div>
}