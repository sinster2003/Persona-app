
const Button = ({ cb }: { cb: () => void }) => {
  return (
    <button
      id="persona_container_btn"
      className="persona-container-btn"
      type="button"
      aria-label="Explain with Persona"
      onClick={() => {
        cb();
      }}
    >
      <span className="persona-btn-logo">✦</span>
      <span className="persona-btn-label">Explain</span>
    </button>
  );
};

export default Button;
