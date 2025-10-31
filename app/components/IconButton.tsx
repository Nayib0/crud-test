import React from "react";
import { Icon, LucideIcon } from "lucide-react";

type Props={
    icon: LucideIcon;
    onClick?: () => void;
    title?  : string;  
    classname?: string;
} 

export default function IconButton ({icon: Icon, onClick, title, classname}:Props) {
    return(
        <button
            onClick={onClick}
            aria-label= {title}
            title={title}
            className={`p-2 rounded-md hover:bg-grey-100 ${classname || ''}`}
            >
                <Icon size={16}/>
            </button>
    )}