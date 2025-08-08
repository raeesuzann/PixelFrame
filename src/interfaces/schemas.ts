import { Dimensions, Settings, Template } from "./types";

// Sizes in mm
const PAPER_SIZES = {
  a3: {
    height: 420,
    width: 297,
  },
  a4: {
    height: 297,
    width: 210,
  },
  a5: {
    height: 210,
    width: 148,
  },
  a6: {
    height: 148,
    width: 105,
  },
  a7: {
    height: 105,
    width: 74,
  },
  cheque: {
    height: 89,
    width: 190.5,
  },
  chequeWithStrip: {
    height: 89,
    width: 218.5,
  },
};

const initialDimension: Dimensions = {
  canvasHeight: PAPER_SIZES.a4.height,
  canvasWidth: PAPER_SIZES.a4.width,
  cellHeight: 10,
  cellWidth: 10,
};

const initialState: Template[] = [];

const initialSettings: Settings = {
  isCellSizeMove: false,
  isMinCellResize: false,
  printableArea: {
    show: false,
  },
};

export { initialDimension, initialSettings, initialState, PAPER_SIZES };
