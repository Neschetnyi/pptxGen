import { useDispatch } from "react-redux";
import { updateSlide } from "../features/slides/slideSlice";

export default function DynamicField({ field, slide }) {
  const dispatch = useDispatch();

  const update = (value) => {
    dispatch(
      updateSlide({
        ...slide,
        content: {
          ...slide.content,
          [field.key]: value,
        },
      }),
    );
  };

  // TEXT
  if (field.type === "text") {
    return (
      <input
        placeholder={field.label}
        value={slide.content[field.key] || ""}
        onChange={(e) => update(e.target.value)}
      />
    );
  }

  // IMAGE
  if (field.type === "image") {
    return (
      <input
        type="file"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;

          const reader = new FileReader();
          reader.onload = () => update(reader.result);
          reader.readAsDataURL(file);
        }}
      />
    );
  }

  // ARRAY
  if (field.type === "array") {
    const items = slide.content[field.key] || [];

    const addItem = () => {
      if (items.length >= field.configurable.max) return;
      update([...items, ""]);
    };

    const updateItem = (index, value) => {
      const newItems = [...items];
      newItems[index] = value;

      dispatch(
        updateSlide({
          ...slide,
          content: {
            ...slide.content,
            [field.key]: newItems,
          },
        }),
      );
    };

    return (
      <div>
        <p>{field.label}</p>

        {items.map((item, i) => (
          <div key={i}>
            {field.configurable.item.type === "image" && (
              <input
                type="file"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;

                  const reader = new FileReader();
                  reader.onload = () => updateItem(i, reader.result);
                  reader.readAsDataURL(file);
                }}
              />
            )}
          </div>
        ))}

        <button onClick={addItem}>Добавить</button>
      </div>
    );
  }

  return null;
}
