import PptxGenJS from "pptxgenjs";
import { resolveSlide } from "../engine/layoutEngine";

export function generatePPTX(slides) {
  const pptx = new PptxGenJS();

  slides.forEach((slideData) => {
    const slide = pptx.addSlide();
    const elements = resolveSlide(slideData);

    elements.forEach((el) => {
      // TEXT
      if (el.type === "text") {
        slide.addText(el.value || "", {
          x: el.x,
          y: el.y,
          w: el.w,
          h: el.h,
          fontSize: el.fontSize,
        });
      }

      // FULL IMAGE (фон)
      if (el.type === "image" && el.full && el.src) {
        slide.addImage({
          data: el.src,
          x: 0,
          y: 0,
          w: 10,
          h: 5.625,
        });
      }

      // 🔥 GALLERY (image-array) — ГЛАВНЫЙ ФИКС
      if (el.type === "image-array") {
        const images = el.images || [];

        const {
          cols = 3,
          size = 2.5,
          gap = 0.3,
          x = 1,
          y = 1,
        } = el.layout || {};

        images.forEach((img, index) => {
          if (!img) return;

          const col = index % cols;
          const row = Math.floor(index / cols);

          slide.addImage({
            data: img,
            x: x + col * (size + gap),
            y: y + row * (size + gap),
            w: size,
            h: size,
          });
        });
      }
    });
  });

  pptx.writeFile("presentation.pptx");
}
