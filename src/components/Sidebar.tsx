import { BrainIcon } from "../icons/BrainIcon";
import { TwitterIcon } from "../icons/TwitterIcon";
import { YoutubeIcon } from "../icons/YoutubeIcon";
import { SidebarItem } from "./SidebarItem";

export function Sidebar(){
    return <div className="h-screen fixed w-72 bg-white border text-slate-500 pl-8 top-0 left-0">
        <div className="flex pt-6  m-2 text-2xl">
            <div className="mr-4 text-purple-600">
            <BrainIcon/>
            </div>
            <div className="">
            Brainly
            </div>
        </div>
        <div className=" text-lg pt-4">
        <SidebarItem text="Twitter" icon={<TwitterIcon/>}/>
        <SidebarItem text={"Youtube"} icon={<YoutubeIcon/> }/>
        </div>
    </div>
}