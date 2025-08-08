import { useCallback, useEffect, useState } from "react";
import { BsBorder } from "react-icons/bs";
import { MdLineWeight } from "react-icons/md";
import { RiAlignItemVerticalCenterLine } from "react-icons/ri";

import { TemplateAction } from "../reducers/templateReducer";

import { Control } from "../interfaces/types";

import axios from "../utils/axios";
import { getIcons } from "../utils/icons";

import Card from "./Card";
import { API_ENDPOINTS } from "../utils/api.endpoint";

interface ControlsProps {
  dispatch: React.Dispatch<TemplateAction>;
  setControlIds: React.Dispatch<React.SetStateAction<number[]>>;
  category: string;
}

const ButtonStyles = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  width: "100%",
  cursor: "pointer",
  padding: "0.45rem",
  border: "1px solid black",
};

function Controls({ dispatch, setControlIds, category }: ControlsProps) {
  const [controlList, setControlList] = useState<Control[]>([]);

  const getControls = useCallback(async (id: string) => {
    const controlList = await axios.get(API_ENDPOINTS.controls, {
      params: { id },
    });

    setControlList(controlList.data.Data);
  }, []);

  useEffect(() => {
    if (category) {
      getControls(category);
    }
  }, [getControls, category]);

  const handleAddField = ({ field }: { field: Control }) => {
    dispatch({
      type: "add",
      payload: { label: field.label, type: field.type, value: field.value },
    });

    setControlIds((prev) => [...prev, field.id]);
  };

  return (
    <Card>
      <div
        id="controls"
        style={{ height: "500px", width: "220px", overflow: "auto" }}
      >
        <label htmlFor="controls">Controls</label>
        {controlList?.map((control, index) => (
          <button
            type="button"
            key={index}
            style={{...ButtonStyles, wordBreak: "break-word", textAlign: "left"}}
            onClick={() => handleAddField({ field: control })}
          >
            <span>{getIcons(control.type)}</span>
            <span>{control.label}</span>
          </button>
        ))}

        <button
          type="button"
          style={ButtonStyles}
          onClick={() =>
            dispatch({ type: "add-line", payload: { type: "LINE" } })
          }
        >
          <MdLineWeight size={20} />
          <span>Line</span>
        </button>
        <button
          type="button"
          style={ButtonStyles}
          onClick={() =>
            dispatch({ type: "add-line", payload: { type: "VERTICAL-LINE" } })
          }
        >
          <RiAlignItemVerticalCenterLine size={20} />
          <span>VERTICAL Line</span>
        </button>
        <button
          type="button"
          style={ButtonStyles}
          onClick={() => dispatch({ type: "add-border", payload: {} })}
        >
          <BsBorder size={20} />
          <span>BORDER</span>
        </button>
      </div>
    </Card>
  );
}

export default Controls;
