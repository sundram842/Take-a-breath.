export function SiblingA({temp,setTemp}:any){
    return(
        <>
        <input type="tex" value={temp} onChange={(e)=>setTemp(e.target.value)} />
        </>
    )
}