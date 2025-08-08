import { CSSProperties } from "react";
import { FIELDTYPE } from "./enum";

export type PaperSizes = "a3" | "a4" | "a5" | "a6";

export interface IBackgroundImage {
  name: string;
  image: string;
  opacity: number;
  isActive: boolean;
}

export interface Dimensions {
  canvasHeight: number;
  canvasWidth: number;
  cellHeight: number;
  cellWidth: number;
}

export interface Cordinates {
  x: number;
  y: number;
}

export interface FieldType {}

export interface Template {
  id: number | string;
  type: string;
  label: string;
  value?: string;
  style: CSSProperties;
  dimension: {
    width: number;
    height: number;
  };
  cordinate: {
    x: number;
    y: number;
  };
}

export interface Control {
  id: number;
  label: string;
  value: string;
  type: FIELDTYPE;
}

export interface ICategory {
  label: string;
  name: string;
}

export interface LoadedTemplate {
  id: number;
  data: string;
  metaData: Template[];
  code: string;
  category: string;
  controlIds: number[];
  dimension: Dimensions;
  backgroundImage?: IBackgroundImage;
}

export interface SavedTemplate {
  data: {
    id: number;
    data: string;
    metaData: string;
    code: string;
    category: string;
  };
  message: string;
}

interface PrintableArea {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

export interface Settings {
  isCellSizeMove: boolean;
  isMinCellResize: boolean;
  printableArea: {
    dimension?: PrintableArea;
    show: boolean;
  };
}

export interface TemplateForm {
  id?: number;
  code: string;
}
