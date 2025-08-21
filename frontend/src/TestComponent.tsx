function TestComponent({id,name,username}: {id:number;name: string; username:string}){
    return <>
    <h1>My Info</h1>

    <p>Name: {id}</p>
    <p>Name: {name}</p>
    <p>Email: {username}</p>
   
    </>
}

export default TestComponent;