import TestComponent from "./TestComponent";

function Myinformation({name,email, isTest}: {name: string; email:string; isTest:boolean}){
    return <>
    <h1>My Info</h1>
    <p>Name: {name}</p>
    <p>Email: {email}</p>
    <p>Email: {isTest}</p>


    {/* <h1> Test Component</h1>

    <TestComponent id={1234} name="hgyhtf" username="sdhbjdb,jd"/>
    */}
    </>
}

export default Myinformation;