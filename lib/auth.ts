export type User={
    email:string
    password:string
}

const user: User[]= [
    {email:"hola@hola.com", password:"1234"},
    {email:"chao@chao.com", password:"1234"}
]
 
export function Login(email:string, password:string): boolean{
    
}