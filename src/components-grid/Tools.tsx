import { initialDimension } from "../interfaces/schemas";
import { Dimensions, IBackgroundImage } from "../interfaces/types";
import BackgroundImage from "./BackgroundImage";
import PaperSizes from "./PaperSizes";

const DimensionCSS = {
  display: "flex",
  alignItems: "center",
  gap: 2,
};

interface ToolsProps {
  dimension: Dimensions;
  backgroundImage: IBackgroundImage;
  setDimension: React.Dispatch<React.SetStateAction<Dimensions>>;
  setBackgroundImage: React.Dispatch<React.SetStateAction<IBackgroundImage>>;
}

function Tools({
  dimension = initialDimension,
  backgroundImage,
  setDimension,
  setBackgroundImage,
}: ToolsProps) {
  return (
    <div
      style={{
        display: "flex",
        gap: "1rem",
        fontSize: "0.85rem",
        padding: "0.25rem",
        width: "100%",
        overflow: "auto",
      }}
    >
      <div style={DimensionCSS}>
        <label htmlFor="cell-height" style={{ textWrap: "nowrap" }}>
          Cell Height(mm):
        </label>
        <input
          id="cell-height"
          className="input-dimension"
          value={dimension.cellHeight}
          min={0}
          type="number"
          placeholder="Enter in mm"
          onChange={(e) =>
            setDimension((prev) => ({ ...prev, cellHeight: +e.target.value }))
          }
        />
      </div>
      <div style={DimensionCSS}>
        <label htmlFor="cell-width" style={{ textWrap: "nowrap" }}>
          Cell Width(mm):
        </label>
        <input
          id="cell-width"
          className="input-dimension"
          value={dimension.cellWidth}
          min={0}
          type="number"
          placeholder="Enter in mm"
          onChange={(e) =>
            setDimension((prev) => ({ ...prev, cellWidth: +e.target.value }))
          }
        />
      </div>
      <div style={DimensionCSS}>
        <label htmlFor="canvas-height" style={{ textWrap: "nowrap" }}>
          Canvas Height(mm):
        </label>
        <input
          id="canvas-height"
          className="input-dimension"
          value={dimension.canvasHeight}
          min={0}
          type="number"
          placeholder="Enter in mm"
          onChange={(e) =>
            setDimension((prev) => ({ ...prev, canvasHeight: +e.target.value }))
          }
        />
      </div>
      <div style={DimensionCSS}>
        <label htmlFor="canvas-width" style={{ textWrap: "nowrap" }}>
          Canvas Width(mm):
        </label>
        <input
          id="canvas-width"
          className="input-dimension"
          value={dimension.canvasWidth}
          min={0}
          type="number"
          placeholder="Enter in mm"
          onChange={(e) =>
            setDimension((prev) => ({ ...prev, canvasWidth: +e.target.value }))
          }
        />
      </div>

      <PaperSizes setDimension={setDimension} />

      <BackgroundImage
        backgroundImage={backgroundImage}
        setBackgroundImage={setBackgroundImage}
      />
    </div>
  );
}

export default Tools;
