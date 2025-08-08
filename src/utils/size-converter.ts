const DPI = 96;

const getInchToPx = (inch: number) => {
  return inch * DPI * window.devicePixelRatio;
};

const getCmToPx = (cm: number) => {
  return (cm / 2.54) * DPI * window.devicePixelRatio;
};

const getMMtoPx = (mm: number) => {
  // console.log(window.devicePixelRatio)
  // return (mm / 25.4) * DPI * window.devicePixelRatio;
  return (mm / 25.4) * DPI
};

const getMMtoCm = (mm: number) => {
  return mm / 10;
};

export { getInchToPx, getCmToPx, getMMtoPx, getMMtoCm };
