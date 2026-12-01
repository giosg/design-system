import type { Ref} from "react";
import { forwardRef } from "react";
import { type SvgComponentProps, generateIconCssVars } from "../types";

function SvgShieldKeyhole(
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
        d="M10.5 15h3l-.575-3.225a1.9 1.9 0 0 0 .787-.725A2 2 0 0 0 14 10a2 2 0 0 0-3.413-1.413A1.93 1.93 0 0 0 10 10a2 2 0 0 0 .287 1.05 1.9 1.9 0 0 0 .788.725Zm1.5 7a9.97 9.97 0 0 1-5.738-3.988A11.5 11.5 0 0 1 4 11.1V5l8-3 8 3v6.1a11.48 11.48 0 0 1-2.263 6.912A9.96 9.96 0 0 1 12 22m0-2.1a8.14 8.14 0 0 0 4.3-3.3 9.5 9.5 0 0 0 1.7-5.5V6.375l-6-2.25-6 2.25V11.1a9.5 9.5 0 0 0 1.7 5.5 8.14 8.14 0 0 0 4.3 3.3"
        data-color="main"
      />
    </svg>
  );
}
const ForwardRef = forwardRef(SvgShieldKeyhole);
export default ForwardRef;
