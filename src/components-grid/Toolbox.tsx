import { CiSettings } from "react-icons/ci";
import { Settings, Template } from "../interfaces/types";
import { TemplateAction } from "../reducers/templateReducer";
import { BACKGROUND_COLOR, BORDER_COLOR, TEXT_COLOR } from "../utils/constants";
import InputColor, { Color } from "react-input-color";

interface ToolboxProps {
  templates: Template[];
  dispatch: React.Dispatch<TemplateAction>;
  selectedField?: number | string;
  settings: Settings | undefined;
  setSettings: React.Dispatch<React.SetStateAction<Settings>>;
}

const ButtonStyle = { fontWeight: "bold", cursor: "pointer" };

function Toolbox({
  templates,
  dispatch,
  selectedField,
  settings,
  setSettings,
}: ToolboxProps) {
  const handleFontIncrease = () => {
    dispatch({ type: "increase-font", payload: { id: selectedField } });
  };

  const handleFontDecrease = () => {
    dispatch({ type: "decrease-font", payload: { id: selectedField } });
  };

  const handleBoldText = () => {
    dispatch({ type: "bold-text", payload: { id: selectedField } });
  };

  const handleItalicText = () => {
    dispatch({ type: "italic-text", payload: { id: selectedField } });
  };

  const handleUnderlineText = () => {
    dispatch({ type: "text-underline", payload: { id: selectedField } });
  };

  const handleTextColorChange = (colorCode: string) => {
    dispatch({
      type: "textColor-change",
      payload: { id: selectedField, style: { color: colorCode } },
    });
  };

  const handleBackgroundColorChange = (colorCode: string) => {
    console.log({colorCode})
    dispatch({
      type: "backgroundColor-change",
      payload: { id: selectedField, style: { backgroundColor: colorCode } },
    });
  };

  const handleBorderIncrease = () => {
    dispatch({ type: "increase-border", payload: { id: selectedField } });
  };

  const handleBorderDecrease = () => {
    dispatch({ type: "decrease-border", payload: { id: selectedField } });
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleBorderStyleChange = (style: any) => {
    dispatch({
      type: "change-border-style",
      payload: { id: selectedField, style: { borderStyle: style } },
    });
  };

  const handleBorderColorChange = (colorCode: string) => {
    dispatch({
      type: "borderColor-change",
      payload: { id: selectedField, style: { borderColor: colorCode } },
    });
  };

  const handleAlignText = (directionStr: string) => {
    const direction = JSON.parse(directionStr);

    dispatch({
      type: "align-text",
      payload: { id: selectedField, style: direction },
    });
  };

  const handleChangeFontFamily = (fontFamily: string) => {
    dispatch({
      type: "change-font-family",
      payload: { id: selectedField, style: { fontFamily } },
    });
  };

  const currentSelectedField = templates?.find(
    (template) => template.id === selectedField
  );

  const textAlignValue = JSON.stringify({
    alignItems: currentSelectedField?.style.alignItems,
    justifyContent: currentSelectedField?.style.justifyContent,
  });

  const handleColorChange = (Color: Color) => {
    console.log({Color})
    handleBackgroundColorChange(Color.hex);
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        fontSize: "0.85rem",
        gap: 4,
        width: "100%",
        overflow: "auto",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          padding: "0.2rem",
          border: "1px dashed black",
        }}
      >
        <div
          id="font-size"
          style={{ display: "flex", alignItems: "center", gap: 10 }}
        >
          <label htmlFor="text">Text</label>
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <button
              type="button"
              onClick={handleFontIncrease}
              style={ButtonStyle}
            >
              +
            </button>
            <span>{currentSelectedField?.style.fontSize ?? 16}</span>
            <button
              type="button"
              onClick={handleFontDecrease}
              style={ButtonStyle}
            >
              -
            </button>
          </div>
          <button type="button" style={ButtonStyle} onClick={handleBoldText}>
            B
          </button>
          <button
            type="button"
            style={{ fontStyle: "italic", cursor: "pointer" }}
            onClick={handleItalicText}
          >
            I
          </button>
          <button
            type="button"
            style={{ textDecoration: "underline", cursor: "pointer" }}
            onClick={handleUnderlineText}
          >
            U
          </button>
        </div>

        <div
          id="color-picker"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 16,
          }}
        >
          <input
            style={{ width: "26px" }}
            type="color"
            id="text-color"
            name="text-color"
            value={currentSelectedField?.style.color ?? TEXT_COLOR}
            onChange={(e) => handleTextColorChange(e.target.value)}
          />

          <div id="text-alignment">
            <select
              name="text-alignment"
              id="text-alignment"
              value={textAlignValue}
              onChange={(e) => handleAlignText(e.target.value)}
            >
              <option value="" disabled>
                Text Alignment
              </option>

              <option value='{"alignItems":"start","justifyContent":"start"}'>
                Top Left
              </option>
              <option value='{"alignItems":"start","justifyContent":"center"}'>
                Top Center
              </option>
              <option value='{"alignItems":"start","justifyContent":"end"}'>
                Top Right
              </option>
              <option value='{"alignItems":"center","justifyContent":"start"}'>
                Left Center
              </option>
              <option value='{"alignItems":"center","justifyContent":"center"}'>
                Center
              </option>
              <option value='{"alignItems":"center","justifyContent":"end"}'>
                Right Center
              </option>
              <option value='{"alignItems":"end","justifyContent":"center"}'>
                Bottom Center
              </option>
              <option value='{"alignItems":"end","justifyContent":"end"}'>
                Bottom Right
              </option>
              <option value='{"alignItems":"end","justifyContent":"start"}'>
                Bottom Left
              </option>
            </select>
          </div>

          <div id="font-family">
            <select
              name="font-family"
              id="font-family"
              value={currentSelectedField?.style.fontFamily}
              onChange={(e) => handleChangeFontFamily(e.target.value)}
            >
              <option value="" disabled>
                Font Family
              </option>
              <option value="Oswald">Oswald</option>
              <option value="Noto Sans JP">Noto Sans JP</option>
              <option value="Maname">Maname</option>
              <option value="Sevillana">Sevillana</option>
              <option value="Roboto">Roboto</option>
              <option value="Times New Roman">Times New Roman</option>
            </select>
          </div>

          <div
            style={{
              display: "flex",
              gap: 4,
              justifyContent: "center",
              alignItems: "center",
              borderLeft: "1px dashed black",
              paddingLeft: "1rem",
            }}
          >
            <label htmlFor="background-color">Background</label>
            {/* <input
              style={{ width: "26px" }}
              type="color"
              id="background-color"
              name="background-color"
              value={
                currentSelectedField?.style.backgroundColor ?? BACKGROUND_COLOR
              } 
              onChange={(e) => handleBackgroundColorChange(e.target.value)}
            /> */}
            <InputColor
              initialValue={
                currentSelectedField?.style.backgroundColor ?? BACKGROUND_COLOR
              }
              onChange={handleColorChange}
            />
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            borderLeft: "1px dashed black",
            paddingLeft: "1rem",
          }}
        >
          <label htmlFor="border">Border </label>
          <div
            id="border"
            style={{ display: "flex", alignItems: "center", gap: 4 }}
          >
            <button type="button" onClick={handleBorderIncrease}>
              +
            </button>
            <span>{currentSelectedField?.style.borderWidth ?? 1}</span>
            <button type="button" onClick={handleBorderDecrease}>
              -
            </button>
          </div>

          <select
            name="border"
            id="border"
            value={currentSelectedField?.style.borderStyle}
            onChange={(e) => handleBorderStyleChange(e.target.value)}
          >
            <option value="" disabled>
              Border
            </option>
            <option value="solid">Solid</option>
            <option value="dotted">Dotted</option>
            <option value="dashed">Dashed</option>
            <option value="double">Double</option>
          </select>

          <input
            style={{ width: "26px" }}
            type="color"
            id="border-color"
            name="border-color"
            value={currentSelectedField?.style.borderColor ?? BORDER_COLOR}
            onChange={(e) => handleBorderColorChange(e.target.value)}
          />
        </div>
      </div>

      <div
        id="settings"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 4,
          margin: "0.3rem",
          padding: "0.2rem",
          border: "1px dashed black",
        }}
      >
        <CiSettings size={18} />
        {/* <div>
          <label htmlFor="isCellSizeMove">Move Cell Size</label>
          <input
            id="isCellSizeMove"
            type="checkbox"
            checked={settings?.isCellSizeMove}
            onChange={() =>
              setSettings((prev) => ({
                ...prev,
                isCellSizeMove: !prev?.isCellSizeMove,
              }))
            }
          />
        </div>

        <div>
          <label htmlFor="isMinCellResize">Resize Min Cell Size</label>
          <input
            id="isMinCellResize"
            type="checkbox"
            checked={settings?.isMinCellResize}
            onChange={() =>
              setSettings((prev) => ({
                ...prev,
                isMinCellResize: !prev?.isMinCellResize,
              }))
            }
          />
        </div> */}

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 4,
          }}
        >
          <input
            id="printableArea"
            type="checkbox"
            checked={settings?.printableArea.show}
            onChange={() =>
              setSettings((prev) => ({
                ...prev,
                printableArea: {
                  ...prev.printableArea,
                  show: !prev.printableArea.show,
                },
              }))
            }
          />
          <label htmlFor="printableArea">Printable Area</label>
        </div>
      </div>
    </div>
  );
}

export default Toolbox;
