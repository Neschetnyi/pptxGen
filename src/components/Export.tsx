import { useSelector } from "react-redux";
import { generatePPTX } from "../utils/pptx";

export default function Export({ goBack }) {
  const slides = useSelector((state: any) => state.slides);

  return (
    <div>
      <button onClick={() => generatePPTX(slides)}>Generate PPTX</button>
      <button onClick={goBack}>Back</button>
    </div>
  );
}
