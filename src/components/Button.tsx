
const Button = ({ cb }: { cb: () => void }) => {
  return (
    <button id="persona_container_btn" className="persona-container-btn" onClick={() => {
        cb();
    }}>
        Explain
    </button>
  )
}

export default Button;