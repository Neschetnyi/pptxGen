export const templates = {
  hero: {
    fields: [
      { key: "title", type: "text", label: "Заголовок" },
      { key: "background", type: "image", label: "Фон" },
    ],

    elements: [
      {
        key: "background",
        type: "image",
        full: true,
      },
      {
        key: "title",
        type: "text",
        x: 1,
        y: 2,
        w: 8,
        h: 1.5,
        fontSize: 36,
      },
    ],
  },

  gallery: {
    fields: [
      {
        key: "images",
        type: "array",
        label: "Картинки",
        configurable: {
          min: 1,
          max: 6,
          item: { type: "image" },
        },
      },
    ],

    elements: [
      {
        key: "images",
        type: "image-array",

        // 🔥 теперь layout задаётся здесь (единый источник правды)
        layout: {
          cols: 3,
          size: 2.5,
          gap: 0.3,
          x: 1,
          y: 1,
        },
      },
    ],
  },
};
