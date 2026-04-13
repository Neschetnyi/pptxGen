import { templates } from "../templates/templates";

export function resolveSlide(slide) {
  const template = templates[slide.type];

  // 🔥 защита от кривых данных
  if (!template) {
    console.warn("Unknown slide type:", slide.type);
    return [];
  }

  if (!template.elements) {
    console.warn("Template has no elements:", slide.type);
    return [];
  }

  return template.elements.map((el) => {
    // FULL IMAGE (фон)
    if (el.full) {
      return {
        ...el,
        src: slide.content?.[el.key],
      };
    }

    // GALLERY
    if (el.type === "image-array") {
      return {
        ...el,
        images: slide.content?.[el.key] || [],
        layout: el.layout, // 🔥 пробрасываем layout дальше
      };
    }

    // TEXT и обычные элементы
    return {
      ...el,
      value: slide.content?.[el.key],
    };
  });
}
