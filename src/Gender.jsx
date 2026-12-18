import { useState } from "react";

function Gender() {
  var [g, setG] = useState(null);
  var handleGender = (e) => {
    setG(e.target.value);
  };
  return (
    <div className="mybox">
      <h1>Gender : {g}</h1>
      <input type="radio" name="gen" value="Male" onChange={handleGender} />
      :Male
      <input type="radio" name="gen" value="Female" onChange={handleGender} />
      :Female
      <input type="radio" name="gen" value="Others" onChange={handleGender} />
      :Others
    </div>
  );
}

export default Gender;
// class component vs functional comp
// controlled component vs uncontrolled comp
// container component vs presentational comp
