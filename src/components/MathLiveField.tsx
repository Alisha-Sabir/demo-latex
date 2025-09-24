// "use client";

// import { useEffect, useRef } from "react";
// import type { MathfieldElement } from "mathlive";

// type MathLiveFieldProps = {
//   onEnter?: (latex: string) => void;
//   onChange?: (latex: string) => void;
//   initialLatex?: string;
//   className?: string;
// };

// export function MathLiveField({
//   onEnter,
//   onChange,
//   initialLatex = "",
//   className,
// }: MathLiveFieldProps) {
//   const containerRef = useRef<HTMLDivElement | null>(null);
//   const mathfieldRef = useRef<MathfieldElement | null>(null);
//   const onEnterRef = useRef(onEnter);
//   const onChangeRef = useRef(onChange);
//   const hasSpaceRef = useRef(false);

//   useEffect(() => {
//     onEnterRef.current = onEnter;
//   }, [onEnter]);

//   useEffect(() => {
//     onChangeRef.current = onChange;
//   }, [onChange]);

//   useEffect(() => {
//     let disposed = false;
//     let cleanup: (() => void) | undefined;

//     (async () => {
//       const { MathfieldElement } = await import("mathlive");
//       if (disposed || !containerRef.current) {
//         return;
//       }

//       const field = new MathfieldElement();
//       mathfieldRef.current = field;
//       field.value = initialLatex;
//       field.style.width = "100%";
//       hasSpaceRef.current = field.getValue("plain-text").includes(" ");

//       const handleKeyDown = (event: KeyboardEvent) => {
//         if (event.key === "Enter") {
//           event.preventDefault();
//           const handler = onEnterRef.current;
//           if (handler) {
//             handler(field.getValue("latex"));
//           }
//           return;
//         }
//       };

//       const handleInput = () => {
//         const latexValue = field.getValue("latex");
//         const handler = onChangeRef.current;
//         if (handler) {
//           handler(latexValue);
//         }

//         const textValue = field.getValue("plain-text");
//         hasSpaceRef.current = textValue.includes(" ");
//       };

//       field.addEventListener("keydown", handleKeyDown);
//       field.addEventListener("input", handleInput);
//       containerRef.current.appendChild(field);

//       cleanup = () => {
//         field.removeEventListener("keydown", handleKeyDown);
//         field.removeEventListener("input", handleInput);
//         field.remove();
//         mathfieldRef.current = null;
//       };
//     })();

//     return () => {
//       disposed = true;
//       if (cleanup) {
//         cleanup();
//       }
//     };
//   }, [initialLatex]);

//   return <div className={className} ref={containerRef} />;
// }

"use client";

import { useEffect, useRef } from "react";
import type { MathfieldElement } from "mathlive";

type MathLiveFieldProps = {
  onEnter?: (latex: string) => void;
  onChange?: (latex: string) => void;
  initialLatex?: string;
  className?: string;
};

export function MathLiveField({
  onEnter,
  onChange,
  initialLatex = "",
  className,
}: MathLiveFieldProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mathfieldRef = useRef<MathfieldElement | null>(null);
  const onEnterRef = useRef(onEnter);
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onEnterRef.current = onEnter;
  }, [onEnter]);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    let disposed = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      const { MathfieldElement } = await import("mathlive");
      if (disposed || !containerRef.current) return;

      const field = new MathfieldElement({
        smartMode: false,
        removeExtraneousParentheses: false,
        // mathModeSpace: "space",
      });

      mathfieldRef.current = field;
      field.value = initialLatex;
      field.style.width = "100%";

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Enter") {
          event.preventDefault();
          const handler = onEnterRef.current;
          if (handler) {
            handler(field.getValue("latex"));
          }
        }
        if (
          event.key === " " ||
          event.code === "Space" ||
          event.key === "Spacebar"
        ) {
          event.preventDefault();
          field.insert("\\;");
          // mf.insert("\\quad");
        }
      };

      const handleInput = () => {
        const latexValue = field.getValue("latex");
        const handler = onChangeRef.current;
        if (handler) {
          handler(latexValue);
        }
      };

      field.addEventListener("keydown", handleKeyDown);
      field.addEventListener("input", handleInput);
      containerRef.current.appendChild(field);

      cleanup = () => {
        field.removeEventListener("keydown", handleKeyDown);
        field.removeEventListener("input", handleInput);
        field.remove();
        mathfieldRef.current = null;
      };
    })();

    return () => {
      disposed = true;
      if (cleanup) cleanup();
    };
  }, [initialLatex]);

  return <div className={className} ref={containerRef} />;
}
