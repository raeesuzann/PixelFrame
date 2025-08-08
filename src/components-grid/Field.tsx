import { JSX } from "react/jsx-runtime";
import { Template } from "../interfaces/types";
import { TemplateAction } from "../reducers/templateReducer";

interface FieldProps {
  template: Template;
  dispatch: React.Dispatch<TemplateAction>;
  isPrint?: boolean;
}

let templateJSX: JSX.Element;

function Field({ template, dispatch, isPrint }: FieldProps) {
  const handleInputChange = (text: string) => {
    dispatch({ type: "input-text", payload: { id: template.id, text } });
  };

  const tableArr = template.value?.split(",");

  switch (template.type) {
    case "TEXT":
      templateJSX = (
        <input
          id={template.label}
          value={template.value}
          placeholder="Enter text"
          style={{
            outline: 0,
            padding: 0,
            margin: 0,
            border: 0,
            width: "85%",
            ...template.style,
          }}
          onChange={(e) => handleInputChange(e.target.value)}
          readOnly={isPrint}
          disabled={isPrint}
        />
      );
      break;
    case "TEXT_BOX":
      templateJSX = (
        <textarea
          id={template.label}
          placeholder="Enter text"
          value={template.value}
          onChange={(e) => handleInputChange(e.target.value)}
          style={{
            ...template.style,
            border: 0,
            outline: 0,
            padding: 0,
            width: "100%",
            height: "100%",
            textAlign: "left",
            zIndex: 0,
            resize: isPrint ? "none" : "unset",
            overflow: "hidden",
          }}
          readOnly={isPrint}
          disabled={isPrint}
        />
      );
      break;
    case "IMAGE":
      templateJSX = (
        <img
          id={template.label}
          src={template.label}
          width={
            template.dimension.width > template.dimension.height
              ? "auto"
              : "100%"
          }
          height={
            template.dimension.height > template.dimension.width
              ? "auto"
              : "100%"
          }
          alt="field"
        />
      );
      break;
    case "TABLE":
      templateJSX = (
        <table
          style={{ width: "100%", height: "100%", borderCollapse: "collapse" }}
        >
          {tableArr?.map((item) => (
            <tr key={item}>
              <td style={{ border: "1px solid black", width: "50%" }}>
                {item}
              </td>
              <td
                id={item}
                style={{ border: "1px solid black", width: "50%" }}
              ></td>
            </tr>
          ))}
        </table>
      );
      break;
    default:
      templateJSX = <span style={{display: "block"}} id={template.label}>{template.label}</span>;
  }

  return templateJSX;
}

export default Field;
