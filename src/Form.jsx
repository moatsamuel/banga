import { useState } from "react"


const Form = () => {

    //a state to track email input
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("") //state to track password input

    function handleLogin(e){
        e.preventDefault();
       // validate: all fields are required
       if(email == "" || password == ""){
            alert("All fields are required");
            return false;
       }
       // send both email and password to an api endpoint
       const data = {
            em: email,
            pw: password
       }
       // send data to server using fetch api
       console.log(data)

    }


  return (
    <div className="container">
        <div className="row">
            <div className="col-md-6 offset-md-3">
                <h2>Login Form</h2>
                <form onSubmit={handleLogin}>

                    <input type="email" className="form-control" placeholder="Email"  value={email} onChange={function(e){
                      setEmail(e.target.value)
                    }} />

                    <input type="password" className="form-control" placeholder="Password" value={password} onChange={function(e){
                        setPassword(e.target.value)
                    }}/>

                <button className="btn btn-primary"> Login </button>
                </form>
            </div>
        </div>
        

    </div>
  )
}

export default Form