import { useState } from "react";
import { Dimensions } from "../interfaces/types";
import { PAPER_SIZES } from "../interfaces/schemas";

interface PaperSizesProps {
  setDimension: React.Dispatch<React.SetStateAction<Dimensions>>;
}

function PaperSizes({ setDimension }: PaperSizesProps) {
  const [paperSize, setPaperSize] = useState("");

  const handleSizeChange = (size: string) => {
    setPaperSize(size);

    setDimension((prev) => {
      switch (size) {
        case "A3":
          return {
            ...prev,
            canvasHeight: PAPER_SIZES.a3.height,
            canvasWidth: PAPER_SIZES.a3.width,
          };
        case "A4":
          return {
            ...prev,
            canvasHeight: PAPER_SIZES.a4.height,
            canvasWidth: PAPER_SIZES.a4.width,
          };
        case "A5":
          return {
            ...prev,
            canvasHeight: PAPER_SIZES.a5.height,
            canvasWidth: PAPER_SIZES.a5.width,
          };
        case "A6":
          return {
            ...prev,
            canvasHeight: PAPER_SIZES.a6.height,
            canvasWidth: PAPER_SIZES.a6.width,
          };
        case "A7":
          return {
            ...prev,
            canvasHeight: PAPER_SIZES.a7.height,
            canvasWidth: PAPER_SIZES.a7.width,
          };
        case "cheque":
          return {
            ...prev,
            canvasHeight: PAPER_SIZES.cheque.height,
            canvasWidth: PAPER_SIZES.cheque.width,
          };
        case "chequeWithStrip":
          return {
            ...prev,
            canvasHeight: PAPER_SIZES.chequeWithStrip.height,
            canvasWidth: PAPER_SIZES.chequeWithStrip.width,
          };
        default:
          return prev;
      }
    });
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
      <label htmlFor="paper-sizes" style={{ textWrap: "nowrap" }}>
        Paper Sizes:
      </label>
      <select
        name="paper-sizes"
        id="paper-sizes"
        value={paperSize}
        onChange={(e) => handleSizeChange(e.target.value)}
      >
        <option value="" disabled>
          Choose Paper Size
        </option>
        <option value="A3">A3</option>
        <option value="A4">A4</option>
        <option value="A5">A5</option>
        <option value="A6">A6</option>
        <option value="A7">A7</option>
        <option value="cheque">Cheque</option>
        <option value="chequeWithStrip">Cheque With Strip</option>
      </select>
    </div>
  );
}

export default PaperSizes;
