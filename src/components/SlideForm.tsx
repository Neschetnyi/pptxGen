import { templates } from "../templates/templates";
import DynamicField from "./DynamicField";
import { useDispatch } from "react-redux";
import { updateSlide } from "../features/slides/slideSlice";

export default function SlideForm({ slide }) {
  const dispatch = useDispatch();
  const template = templates[slide.type];

  return (
    <div className="p-4 border mb-4">
      {/* SELECT TYPE */}
      <select
        value={slide.type}
        onChange={(e) =>
          dispatch(
            updateSlide({
              ...slide,
              type: e.target.value,
              content: {},
            }),
          )
        }
      >
        {Object.keys(templates).map((key) => (
          <option key={key} value={key}>
            {key}
          </option>
        ))}
      </select>

      {/* DYNAMIC FIELDS */}
      {template.fields.map((field) => (
        <DynamicField key={field.key} field={field} slide={slide} />
      ))}
    </div>
  );
}
