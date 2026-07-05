
const Button = () => {
  console.log("button click");
  return (
    <button id="persona_container_btn" style={{ backgroundColor: "blue", color: "white" }} onClick={() => console.log("click me")}>
        Click Me
    </button>
  )
}

export default Button;