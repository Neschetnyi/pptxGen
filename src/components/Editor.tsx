import { useSelector, useDispatch } from "react-redux";
import { addSlide, resetSlides } from "../features/slides/slideSlice";
import SlideForm from "./SlideForm";

export default function Editor({ goPreview }) {
  const slides = useSelector((state: any) => state.slides);
  const dispatch = useDispatch();

  return (
    <div className="p-6">
      {slides.map((slide) => (
        <SlideForm key={slide.id} slide={slide} />
      ))}

      <button onClick={() => dispatch(addSlide())}>Add Slide</button>

      <button
        onClick={() => {
          if (confirm("Удалить все слайды?")) {
            dispatch(resetSlides());
          }
        }}
      >
        🔥 Reset
      </button>

      <button onClick={goPreview}>Preview</button>
    </div>
  );
}
