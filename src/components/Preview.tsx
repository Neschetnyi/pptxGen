import { useSelector } from "react-redux";
import SlideView from "./SlideView";

export default function Preview({ goExport, goBack }) {
  const slides = useSelector((state: any) => state.slides);

  return (
    <div>
      {slides.map((s) => (
        <SlideView key={s.id} slide={s} />
      ))}

      <button onClick={goBack}>Back</button>
      <button onClick={goExport}>Export</button>
    </div>
  );
}
