import UserContext from "./UserContext";
function UserCtxtProvider({ children }) {
  function abc() {
    alert("HI im from UserCtxtProvider Component");
  }
  return (
    <UserContext.Provider
      value={{ email: "praveengclasses@gmail.com", gender: "male", abc }}
    >
      {children}
    </UserContext.Provider>
  );
}

export default UserCtxtProvider;
