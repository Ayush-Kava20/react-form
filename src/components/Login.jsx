import { useRef, useState } from "react";

export default function Login() {
  // const email = useRef();
  // const password = useRef();
  // const [enteredEmail , setEnteredEmail ] = useState('');
  // const [enteredPassword , setEnteredPassword ] = useState('');

  const [enteredValue, setEnteredValue]  = useState({
    email: '',
    password: ''
  })

  function handleInputChange(identifier, event){
    setEnteredValue(prevValue => ({
      ...prevValue,
      [identifier]: event.target.value
    }))
  }


  function handleSubmit(event){
    event.preventDefault();
    console.log(enteredValue)
  }
  
  // function handleEmailChange(event){
  //   setEnteredEmail(event.target.value);
  // }

  // function handlePasswordChange(event){
  //   setEnteredPassword(event.target.value);
  // }


  return (
    <form>
      <h2>Login</h2>

      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" onChange={(event) => handleInputChange('email', event)} value={ente}/>
        </div>

        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" onChange={(event) => handleInputChange('password', event)} />
        </div>
      </div>

      <p className="form-actions">
        <button className="button button-flat">Reset</button>
        <button className="button" onClick={handleSubmit}>Login</button>
      </p>
    </form>
  );
}
