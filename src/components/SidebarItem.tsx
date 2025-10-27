import type { ReactElement } from "react";

export function SidebarItem({text, icon}:{text:string; icon:ReactElement}){
    return <div className="flex cursor-pointer rounded hover:bg-slate-200 transition-all  duration-150 p-2 max-w-56">
        <div className="pr-4">
        {icon}
        </div>
        <div className="">
            {text}
        </div>
    </div>
}