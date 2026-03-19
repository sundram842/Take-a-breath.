import { useState } from "react"
import { SiblingA } from "./sibling-a";
import { SiblingB } from "./sibling-b";

export  function Parent(){
    const[temparature,setTemprature]=useState(0);
    return(
        <>
        <SiblingA temp={temparature} setTemp={setTemprature}/>
        <SiblingB tem={temparature} />
        </>
    )
}