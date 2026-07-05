import Button from "../components/Button";

const Explainer = ({ cb }: { cb: () => void }) => {
  return (
    <div className="persona-explainer-wrapper">
      <Button cb={cb} />
    </div>
  )
}

export default Explainer;