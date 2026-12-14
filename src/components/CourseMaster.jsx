import Course from "./Course";

function CourseMaster() {
  return (
    <div
      style={{
        backgroundColor: "#f3f3f3",
        padding: "20px",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-evenly",
        gap: "20px",
      }}
    >
      <Course></Course>
      <Course></Course>
      <Course></Course>
      <Course></Course>
      <Course></Course>
      <Course></Course>
      <Course></Course>
    </div>
  );
}

export default CourseMaster;
