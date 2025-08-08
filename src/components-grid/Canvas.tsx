import {
  Dimensions,
  IBackgroundImage,
  Settings,
  Template,
} from '../interfaces/types';
import { TemplateAction } from '../reducers/templateReducer';
import DraggableComponent from './DraggableComponent';
import Ruler from './Ruler';

interface CanvasProps extends Dimensions {
  templates: Template[];
  dispatch: React.Dispatch<TemplateAction>;
  setSelectedField: React.Dispatch<
    React.SetStateAction<number | string | undefined>
  >;
  selectedField?: number | string;
  isPrint?: boolean;
  backgroundImage?: IBackgroundImage;
  settings?: Settings;
}

function Canvas({
  canvasHeight,
  canvasWidth,
  cellHeight,
  cellWidth,
  templates,
  dispatch,
  selectedField,
  setSelectedField,
  isPrint,
  backgroundImage,
  settings,
}: CanvasProps) {
  const hasBackgroundStyles = backgroundImage?.image
    ? {
        backgroundSize: 'auto',
        backgroundRepeat: 'no-repeat',
        backgroundImage: `linear-gradient(rgba(255,255,255,${
          1 - backgroundImage?.opacity
        }), rgba(255,255,255,${1 - backgroundImage?.opacity})), url('${
          backgroundImage.image
        }')`,
        //     background: `conic-gradient(from 90deg at 1px 1px,#0000 90deg,black 0)
        // 0 0/${cellHeight}cm ${cellHeight}cm`,
      }
    : {
        backgroundSize: isPrint
          ? `${cellWidth}cm ${cellHeight}cm`
          : `${cellWidth}px ${cellHeight}px`,
        backgroundImage: `
                      linear-gradient(to right, #AEA496 1px, transparent 1px),
                      linear-gradient(to bottom, #AEA496 1px, transparent 1px)
        `,
      };

  const isPrintStyles = !isPrint && {
    border: '1px solid black',
    ...hasBackgroundStyles,
  };

  return (
    <Ruler
      isPrint={isPrint}
      totalHeightScale={canvasHeight / cellHeight}
      totalWidthScale={canvasWidth / cellWidth}
    >
      <div
        style={{
          width: isPrint ? `${canvasWidth}cm` : `${canvasWidth}px`,
          height: isPrint ? `${canvasHeight}cm` : `${canvasHeight}px`,
          position: 'relative',
          overflow: 'visible',
          ...isPrintStyles,
        }}
      >
        {!isPrint && settings?.printableArea.show && (
          <div
            style={{
              position: 'absolute',
              inset: '0.42cm 0cm',
              // height: "0.42cm",
              // backgroundColor: "red",
              border: '2px dashed red',
              opacity: 0.3,
            }}
          />
        )}
        {templates.map((template) => (
          <DraggableComponent
            isPrint={isPrint}
            key={template.id}
            cellHeight={cellHeight}
            cellWidth={cellWidth}
            canvasHeight={canvasHeight}
            canvasWidth={canvasWidth}
            template={template}
            dispatch={dispatch}
            selectedField={selectedField}
            setSelectedField={setSelectedField}
            settings={settings}
          />
        ))}
        <div className="pagebreak" />
      </div>
    </Ruler>
  );
}

export default Canvas;
