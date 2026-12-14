function Course() {
  return (
    <div
      style={{
        width: "400px",
        boxShadow: "1px 1px 2px",
        overflow: "hidden",
        borderRadius: "5px",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "220px",
          borderRadius: "5px",
          backgroundColor: "gray",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          overflow: "hidden",
          color: "white",
        }}
      >
        Thumbnail
      </div>
      <p style={{ textAlign: "justify", padding: "10px" }}>
        This is a wider card with supporting text below as a natural lead-in to
        additional content. This content is a little bit longer.
      </p>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "10px",
        }}
      >
        <div>
          <button>View</button>
          <button>Delete</button>
        </div>
        9mins
      </div>
    </div>
  );
}

export default Course;
