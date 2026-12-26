import React from "react";
import { useRegisterUserMutation } from "../services/authapi";
function Register() {
  var [user, setUser] = React.useState({
    name: "",
    email: "",
    password: "",
  });
  var [registerFn] = useRegisterUserMutation();
  var handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };
  var handleRegister = (user) => {
    registerFn(user).then((res) => {
      console.log(res);
    });
  };
  return (
    <div>
      <h1>Register</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleRegister(user);
        }}
      >
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          onChange={handleChange}
          value={user.name}
        ></input>
        <br></br>
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          onChange={handleChange}
          value={user.email}
        ></input>
        <br></br>
        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          onChange={handleChange}
          value={user.password}
        ></input>
        <br></br>
        <button>Register</button>
      </form>
    </div>
  );
}

export default Register;
