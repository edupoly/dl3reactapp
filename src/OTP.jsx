import React from "react";

function OTP({ ref }) {
  return (
    <div className="mybox">
      <b>Enter OTP</b>
      <input type="text" ref={ref} />
    </div>
  );
}

export default OTP;
