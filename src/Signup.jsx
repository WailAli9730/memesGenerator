import { useState } from "react";

export default function Signup() {
  const [user, setuser] = useState({
    email: "",
    password: "",
    passwordConformation: "",
    role: "",
    joinNewsLetter: false,
  });
  function handelChanges(e) {
    const { name, value, type, checked } = e.target;

    setuser((prevstate) => {
    return { ...prevstate, [name]: type === "checkbox" ? checked : value };
    });
    console.log(user);
  }
  function handelSubmit(e){
    e.preventDefault()
user.password === user.passwordConformation &&
       console.log("successfully sign up")
       user.joinNewsLetter && console.log("thanks for joining")
       console.log(user)
       setuser({
        email: "",
        password: "",
        passwordConformation: "",
        role: "",
        joinNewsLetter: false,
      })
    }

  
  return (
   
        <form onSubmit={handelSubmit}  className="signup" method="POST">
      <input
        type="email"
        name="email"
        placeholder="email"
        onChange={ handelChanges}
        value={user.email}
      />

      <input
        type="password"
        name="password"
        placeholder="password"
        onChange={ handelChanges}
        value={user.password}
      />
      <input
        type="password"
        name="passwordConformation"
        placeholder="password conformation"
        onChange={ handelChanges}
        value={user.passwordConformation}
      />

      <fieldset className="fieldset">
        <legend>what is your role</legend>
        <div className="radio">
        <label htmlFor="admin">admin</label>
        <input id="admin" type="radio" name="role" value="admin" onChange={ handelChanges}/>
        </div>
        <div className="radio">
        <label htmlFor="user">user</label>
        <input type="radio" id="user" name="role" value="user"  onChange={ handelChanges}/>
        </div >
      </fieldset>
      <div className="check">
      <label htmlFor="joinNewsLetter">join News Letter</label>
      <input id="joinNewsLetter" type="checkbox" name="joinNewsLetter" checked={user.joinNewsLetter}  onChange={ handelChanges}/>
      </div>
   <button type="submit" >submit</button>
      </form>

  );
}
