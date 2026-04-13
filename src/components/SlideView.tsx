import { resolveSlide } from "../engine/layoutEngine";

const SCALE = 100; // 1 inch = 100px

export default function SlideView({ slide }) {
  const elements = resolveSlide(slide);

  return (
    <div
      style={{
        position: "relative",
        width: 10 * SCALE,
        height: 5.625 * SCALE,
        border: "1px solid black",
      }}
    >
      {elements.map((el, i) => {
        // TEXT
        if (el.type === "text") {
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: el.x * SCALE,
                top: el.y * SCALE,
                width: el.w * SCALE,
                height: el.h * SCALE,
                fontSize: el.fontSize,
              }}
            >
              {el.value}
            </div>
          );
        }

        // FULL IMAGE
        if (el.type === "image" && el.full && el.src) {
          return (
            <img
              key={i}
              src={el.src}
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          );
        }

        // 🔥 GALLERY (1:1 с pptx)
        if (el.type === "image-array") {
          const images = el.images || [];

          const {
            cols = 3,
            size = 2.5,
            gap = 0.3,
            x = 1,
            y = 1,
          } = el.layout || {};

          return images.map((img, index) => {
            if (!img) return null;

            const col = index % cols;
            const row = Math.floor(index / cols);

            return (
              <img
                key={`${i}-${index}`}
                src={img}
                style={{
                  position: "absolute",
                  left: (x + col * (size + gap)) * SCALE,
                  top: (y + row * (size + gap)) * SCALE,
                  width: size * SCALE,
                  height: size * SCALE,
                  objectFit: "cover",
                }}
              />
            );
          });
        }

        return null;
      })}
    </div>
  );
}
