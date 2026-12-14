//code for hero component
function Hero() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "50px 400px",
      }}
    >
      <div style={{ fontSize: "2.5em" }}>Album example</div>
      <p
        style={{
          textAlign: "center",
          fontSize: "1.25em",
          lineHeight: "1.5em",
          color: "gray",
        }}
      >
        Something short and leading about the collection below—its contents, the
        creator, etc. Make it short and sweet, but not too short so folks don’t
        simply skip over it entirely.
      </p>
      <div>
        <button>Main call to action</button>
        <button>Secondary action</button>
      </div>
    </div>
  );
}
export default Hero;
