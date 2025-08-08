import { AiFillFileImage, AiOutlineTable } from "react-icons/ai";
import { PiTextAaFill, PiTextTFill } from "react-icons/pi";

import { FIELDTYPE } from "../interfaces/enum";

export const getIcons = (type: FIELDTYPE) => {
  let icon = <PiTextAaFill size={20} />;

  switch (type) {
    case FIELDTYPE.IMAGE:
      icon = <AiFillFileImage size={20} />;
      break;
    case FIELDTYPE.TABLE:
      icon = <AiOutlineTable size={20} />;
      break;
    case FIELDTYPE.TEXT:
      icon = <PiTextTFill size={20} />;
      break;
  }

  return icon;
};
