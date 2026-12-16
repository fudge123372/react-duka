function Message(){
    // javascript xml
    let name = 'Larry'
    if (name)
        return  <h1>Hello {name} </h1>
    return <h1>Niaje</h1>
}

function Greet (){
    let name:string="Larry";
if (name) {
    return `Hello ${name}` //backticks used in javascript template-string issue
}
else{
    return 'Niaje'
}
}

export {Greet};

export default Message