import { CSSProperties, SyntheticEvent } from "react";
import Draggable, { DraggableEvent } from "react-draggable";
import { Resizable, ResizableBox, ResizeCallbackData } from "react-resizable";
import { RxCross2 } from "react-icons/rx";
import "react-resizable/css/styles.css";

import {
  Cordinates,
  Dimensions,
  Settings,
  Template,
} from "../interfaces/types";
import { TemplateAction } from "../reducers/templateReducer";
import Field from "./Field";

const closeIconStyle: CSSProperties = {
  position: "absolute",
  top: -5,
  left: -5,
  backgroundColor: "white",
  border: "1px solid red",
  borderRadius: "50%",
  height: 12,
  width: 12,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontSize: "10px",
  color: "red",
  cursor: "pointer",
};

interface DraggableComponentProps extends Dimensions {
  template: Template;
  setSelectedField: React.Dispatch<React.SetStateAction<number | string | undefined>>;
  selectedField?: number | string;
  dispatch: React.Dispatch<TemplateAction>;
  isPrint?: boolean;
  settings?: Settings;
}

function DraggableComponent({
  cellHeight,
  cellWidth,
  canvasHeight,
  canvasWidth,
  template,
  dispatch,
  setSelectedField,
  selectedField,
  isPrint,
  settings,
}: DraggableComponentProps) {
  const dragHandlers = {};

  const onControlledDrag = (_e: DraggableEvent, position: Cordinates) => {
    dispatch({
      type: "drag",
      payload: { id: template.id, cordinate: { x: position.x, y: position.y } },
    });
  };

  const onControlledDragStop = (e: DraggableEvent, position: Cordinates) => {
    onControlledDrag(e, position);
  };

  const handleResize = (
    event: SyntheticEvent,
    { size }: ResizeCallbackData,
    templateType: string
  ) => {
    event.stopPropagation();

    const verticalTemplateSize =
      templateType === "VERTICAL-LINE"
        ? { height: size.height, width: 0 }
        : size;

    dispatch({
      type: "resize",
      payload: {
        id: template.id,
        dimension:
          templateType === "LINE"
            ? { height: 0, width: size.width }
            : verticalTemplateSize,
      },
    });
  };

  const handleRemove = (e: SyntheticEvent) => {
    e.stopPropagation();
    dispatch({ type: "remove", payload: { id: template.id } });
  };

  const isLine = template.type === "LINE" || template.type === "VERTICAL-LINE";

  const draggableClassName = !isPrint
    ? `draggable-component ${selectedField === template.id && "selected"} ${
        isLine && "line-div"
      }`
    : "";

  return (
    <Draggable
      bounds="parent"
      grid={settings?.isCellSizeMove ? [cellHeight, cellWidth] : undefined}
      {...dragHandlers}
      position={template.cordinate}
      onDrag={onControlledDrag}
      onStop={onControlledDragStop}
      cancel=".react-resizable-handle"
      onStart={() => setSelectedField(template.id)}
    >
      {isLine ? (
        <Resizable
          className={draggableClassName}
          width={template.dimension.width}
          height={template.dimension.height}
          minConstraints={
            settings?.isMinCellResize ? [cellWidth, cellHeight] : undefined
          }
          maxConstraints={[canvasWidth, canvasHeight]}
          onResize={(event, size) => handleResize(event, size, template.type)}
          handle={isPrint ? <></> : null}
          resizeHandles={template.type === "VERTICAL-LINE" ? ["s"] : ["e"]}
        >
          <div style={{ position: "absolute" }}>
            <div
              id="line"
              style={{ ...template.style, ...template.dimension }}
            />

            {!isPrint && (
              <span role="none" style={closeIconStyle} onClick={handleRemove}>
                <RxCross2 />
              </span>
            )}
          </div>
        </Resizable>
      ) : (
        <ResizableBox
          width={template.dimension.width}
          height={template.dimension.height}
          minConstraints={
            settings?.isMinCellResize ? [cellWidth, cellHeight] : undefined
          }
          maxConstraints={[canvasWidth, canvasHeight]}
          onResize={(event, size) => handleResize(event, size, template.type)}
          handle={isPrint ? <></> : null}
          className={draggableClassName}
          style={{
            outline: 0,
            position: "absolute",
            cursor: "pointer",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            ...template.style,
            ...template.dimension,
          }}
          resizeHandles={["e", "s", "se"]}
        >
          <Field template={template} dispatch={dispatch} isPrint={isPrint} />

          {!isPrint && (
            <span role="none" style={closeIconStyle} onClick={handleRemove}>
              <RxCross2 />
            </span>
          )}
        </ResizableBox>
      )}
    </Draggable>
  );
}

export default DraggableComponent;
