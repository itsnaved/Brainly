import { DeleteIcon } from "../icons/DeleteIcon";
import { DocumentText } from "../icons/DocumentText";
import { ShareIcon } from "../icons/ShareIcon";

interface CardProps{
    title:string;
    link: string;
    type: "twitter" | "youtube";

}
export function Card({title, link, type}: CardProps){
    return <div>
        <div className="max-w-72 rounded-xl border border-slate-300  bg-white min-h-48 min-w-64" >
            {/* <div > className="justify-between flex items-center" */}
            
                <div className="p-2 gap-4">

                    <div className="flex justify-between items-center text-gray-500 ">
                <div className="flex items-center text-md ">
                    <div className="pr-2 pl-2 ">
                    <DocumentText/>
                    </div>
                    {title}
                </div>
                <div className="flex pr-4 ">
                    <div className="pr-2">
                    <ShareIcon/>
                    </div>
                    <DeleteIcon/>
                </div>
                </div>



                {/* <iframe width="560" height="315" src="https://www.youtube.com/embed/WwoItTk4BvI?si=5nlYxZrgFzcwRzyI" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe> */}
                    <div className="pt-4 ">
                        {type=== "youtube" && <iframe className="w-full" src={link.replace("watch?v=","embed/")} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>}
                        {type==="twitter" && <blockquote className="twitter-tweet"><a href={link.replace("x.com","twitter.com")}></a>  </blockquote>}
                {/* <blockquote className="twitter-tweet"><a href="https://twitter.com/itsnaved11/status/1944766828330262579"></a>  </blockquote> */}
                {/* {link} */}

                    </div>

                </div>
          
        </div>
    </div>
}