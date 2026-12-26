import { useState } from "react";
import { useLoginUserMutation } from "../services/authapi";
import { useDispatch } from "react-redux";
import { updateUser } from "./userSlice";
import { useNavigate } from "react-router-dom";

function Login() {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  var [loginFn] = useLoginUserMutation();
  const loginUser = (user) => {
    console.log(user);
    loginFn(user).then((res) => {
      dispatch(updateUser({ ...res.data.user, token: res.data.token }));
      navigate("/products");
    });
  };
  return (
    <div>
      <h1>Login</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          loginUser(user);
        }}
      >
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          onChange={(e) => {
            setUser({ ...user, [e.target.name]: e.target.value });
          }}
          value={user.email}
        ></input>
        <br></br>
        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          onChange={(e) => {
            setUser({ ...user, [e.target.name]: e.target.value });
          }}
          value={user.password}
        ></input>
        <br></br>
        <button>Login</button>
      </form>
    </div>
  );
}

export default Login;
