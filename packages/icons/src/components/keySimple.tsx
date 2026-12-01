import type { Ref} from "react";
import { forwardRef } from "react";
import { type SvgComponentProps, generateIconCssVars } from "../types";

function SvgKeySimple(
  { color, colorAcc, colorAlt, style, ...props }: SvgComponentProps,
  ref: Ref<SVGSVGElement>,
): JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      fill="none"
      viewBox="0 0 24 24"
      style={{
        ...generateIconCssVars({
          color,
          colorAcc,
          colorAlt,
        }),
        ...style,
      }}
      ref={ref}
      {...props}
    >
      <path
        fill="currentColor"
        d="M7 18a5.8 5.8 0 0 1-4.25-1.75A5.8 5.8 0 0 1 1 12a5.8 5.8 0 0 1 1.75-4.25A5.8 5.8 0 0 1 7 6a5.77 5.77 0 0 1 3.025.825A6.2 6.2 0 0 1 12.2 9H23v6h-2v3h-6v-3h-2.8a6.2 6.2 0 0 1-2.175 2.175A5.77 5.77 0 0 1 7 18m0-2a3.56 3.56 0 0 0 2.65-1.012A4.1 4.1 0 0 0 10.85 13H17v3h2v-3h2v-2H10.85a4.1 4.1 0 0 0-1.2-1.988A3.56 3.56 0 0 0 7 8a3.85 3.85 0 0 0-2.825 1.175 3.984 3.984 0 0 0 0 5.65A3.85 3.85 0 0 0 7 16m0-2a2 2 0 0 0 1.412-3.413 1.993 1.993 0 0 0-2.825 0A2 2 0 0 0 7 14"
        data-color="main"
      />
    </svg>
  );
}
const ForwardRef = forwardRef(SvgKeySimple);
export default ForwardRef;
