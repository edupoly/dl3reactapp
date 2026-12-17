import React, { useEffect, useRef } from "react";
import OTP from "./OTP";

function Login() {
  var rf1 = useRef();
  var rf2 = useRef();
  var rf3 = useRef();
  useEffect(() => {
    rf1.current.focus();
  }, []);
  function checkEnter(ev) {
    if (ev.key === "Enter") {
      rf2.current.focus();
    }
  }

  function checkEnterPwd(ev) {
    if (ev.key === "Enter") {
      rf3.current.focus();
    }
  }

  return (
    <div className="mybox">
      <h1>Login</h1>
      <input
        type="text"
        placeholder="enter username"
        ref={rf1}
        onKeyUp={(event) => {
          checkEnter(event);
        }}
      />
      <br />
      <input
        type="text"
        placeholder="enter password"
        ref={rf2}
        onKeyUp={(event) => {
          checkEnterPwd(event);
        }}
      />
      <br />
      <OTP ref={rf3}></OTP>
      <br></br>
      <button>Login</button>
    </div>
  );
}

export default Login;
