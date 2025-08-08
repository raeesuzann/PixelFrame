import { Template } from "../interfaces/types";
import { getCmToPx } from "../utils/size-converter";

export const TemplateData: Template[] = [
  {
    id: 1,
    type: "LABEL",
    cordinate: {
      x: getCmToPx(1),
      y: getCmToPx(1),
    },
    dimension: {
      width: 100,
      height: getCmToPx(1),
    },
    label: "label 1",
    style: {
      backgroundColor: "#FFFF00",
      color: "#000000",
      fontSize: 16,
      fontWeight: "normal",
      fontStyle: "normal",
      textDecoration: "none",
      fontFamily: "Roboto",
      textAlign: "left",
    },
  },
  {
    id: 2,
    type: "TEXT",
    cordinate: {
      x: getCmToPx(1),
      y: getCmToPx(1),
    },
    dimension: {
      width: 300,
      height: getCmToPx(1),
    },
    label: "Text",
    style: {
      backgroundColor: "#008000",
      color: "#FFFFFF",
      fontSize: 16,
      fontWeight: "normal",
      fontStyle: "normal",
      textDecoration: "none",
      fontFamily: "Roboto",
      textAlign: "center",
    },
  },

  {
    id: 3,
    type: "LABEL",
    cordinate: {
      x: getCmToPx(1),
      y: getCmToPx(1),
    },
    dimension: {
      width: 200,
      height: getCmToPx(1),
    },
    label: "Label 2",
    style: {
      backgroundColor: "#FF0000",
      color: "#000000",
      fontSize: 16,
      fontWeight: "normal",
      fontStyle: "normal",
      textDecoration: "none",
      fontFamily: "Roboto",
      textAlign: "center",
    },
  },
];
