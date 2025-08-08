/* eslint-disable @typescript-eslint/no-explicit-any */
import { Reducer } from "react";
import { v4 as uuid } from "uuid";

import { Template } from "../interfaces/types";
import { BACKGROUND_COLOR, TEXT_COLOR } from "../utils/constants";

type IAction =
  | "load"
  | "drag"
  | "resize"
  | "edit"
  | "add"
  | "add-border"
  | "add-line"
  | "remove"
  | "increase-font"
  | "decrease-font"
  | "bold-text"
  | "italic-text"
  | "text-underline"
  | "textColor-change"
  | "backgroundColor-change"
  | "increase-border"
  | "decrease-border"
  | "change-border-style"
  | "borderColor-change"
  | "align-text"
  | "change-font-family"
  | "input-text";

export interface TemplateAction {
  type: IAction;
  payload: Partial<any>;
}

export const templateReducer: Reducer<Template[], TemplateAction> = (
  state,
  { payload, type }
) => {
  switch (type) {
    case "load":
      return [...(<[]>payload)];
    case "drag":
      return state.map((item) =>
        item.id === payload?.id
          ? {
              ...item,
              cordinate: {
                x: payload.cordinate?.x ?? item.cordinate.x,
                y: payload.cordinate?.y ?? item.cordinate.y,
              },
            }
          : item
      );
    case "resize":
      return state.map((item) =>
        item.id === payload?.id
          ? {
              ...item,
              dimension: {
                height:
                  (payload.type === "LINE" ? 0 : payload.dimension?.height) ??
                  item.dimension.height,
                width: payload.dimension?.width ?? item.dimension.width,
              },
            }
          : item
      );
    case "edit":
      return state.map((item) =>
        item.id === payload?.id
          ? {
              ...item,
              label: payload.label ?? "",
            }
          : item
      );
    case "add":
      return [
        ...state,
        {
          id: uuid(),
          type: payload?.type ?? "",
          label: payload?.label ?? "",
          value: payload?.value ?? "",
          cordinate: { x: 40, y: 40 },
          dimension: {
            width: payload.type === "IMAGE" ? 120 : 200,
            height:
              payload?.type === "TABLE"
                ? 100
                : payload?.type === "IMAGE"
                ? 120
                : 40,
          },
          style: {
            backgroundColor: BACKGROUND_COLOR,
            color: TEXT_COLOR,
            fontSize: 14,
            fontWeight: "normal",
            fontStyle: "normal",
            textDecoration: "none",
            fontFamily: "Times New Roman",
            textAlign: "center",
            borderWidth: 0,
            borderStyle: "solid",
            borderColor: "none",
            zIndex: 2,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            lineHeight: 1.2,
          },
        },
      ];
    case "add-border":
      return [
        ...state,
        {
          id: uuid(),
          type: "div",
          label: payload?.label ?? "",
          cordinate: { x: 40, y: 40 },
          dimension: { width: 200, height: 40 },
          style: {
            borderWidth: 1,
            borderColor: "black",
            borderStyle: "solid",
            background: "none",
            zIndex: 1,
          },
        },
      ];
    case "add-line":
      return [
        ...state,
        {
          id: uuid(),
          type: payload.type ?? "LINE",
          label: payload?.label ?? "",
          cordinate: { x: 40, y: 40 },
          dimension:
            payload.type === "VERTICAL-LINE"
              ? { height: 200, width: 0 }
              : { height: 0, width: 200 },
          style: {
            borderWidth: 1,
            borderColor: "black",
            borderStyle: "solid",
            background: "none",
            zIndex: 3,
          },
        },
      ];
    case "remove":
      return state.filter((item) => item.id !== payload?.id);
    case "increase-font":
      return state.map((item) =>
        item.id === payload?.id
          ? {
              ...item,
              style: {
                ...item.style,
                fontSize: Number(item.style.fontSize) + 1,
              },
            }
          : item
      );
    case "decrease-font":
      return state.map((item) =>
        item.id === payload?.id
          ? {
              ...item,
              style: {
                ...item.style,
                fontSize: Number(item.style.fontSize) - 1,
              },
            }
          : item
      );
    case "bold-text":
      return state.map((item) =>
        item.id === payload?.id
          ? {
              ...item,
              style: {
                ...item.style,
                fontWeight:
                  item.style.fontWeight === "bold" ? "normal" : "bold",
              },
            }
          : item
      );
    case "italic-text":
      return state.map((item) =>
        item.id === payload?.id
          ? {
              ...item,
              style: {
                ...item.style,
                fontStyle:
                  item.style.fontStyle === "italic" ? "normal" : "italic",
              },
            }
          : item
      );
    case "text-underline":
      return state.map((item) =>
        item.id === payload?.id
          ? {
              ...item,
              style: {
                ...item.style,
                textDecoration:
                  item.style.textDecoration === "underline"
                    ? "none"
                    : "underline",
              },
            }
          : item
      );
    case "textColor-change":
      return state.map((item) =>
        item.id === payload?.id
          ? {
              ...item,
              style: {
                ...item.style,
                color: payload.style.color,
              },
            }
          : item
      );
    case "backgroundColor-change":
      return state.map((item) =>
        item.id === payload?.id
          ? {
              ...item,
              style: {
                ...item.style,
                backgroundColor: payload.style.backgroundColor,
              },
            }
          : item
      );
    case "increase-border":
      return state.map((item) =>
        item.id === payload?.id
          ? {
              ...item,
              style: {
                ...item.style,
                borderWidth: Number(item.style.borderWidth) + 1,
              },
            }
          : item
      );
    case "decrease-border":
      return state.map((item) =>
        item.id === payload?.id
          ? {
              ...item,
              style: {
                ...item.style,
                borderWidth: Number(item.style.borderWidth) - 1,
              },
            }
          : item
      );
    case "change-border-style":
      return state.map((item) =>
        item.id === payload?.id
          ? {
              ...item,
              style: {
                ...item.style,
                borderStyle:
                  payload.style.borderStyle ?? item.style.borderStyle,
              },
            }
          : item
      );

    case "borderColor-change":
      return state.map((item) =>
        item.id === payload?.id
          ? {
              ...item,
              style: {
                ...item.style,
                borderColor: payload.style.borderColor,
              },
            }
          : item
      );
    case "align-text":
      return state.map((item) =>
        item.id === payload?.id
          ? {
              ...item,
              style: {
                ...item.style,
                ...payload.style,
              },
            }
          : item
      );
    case "change-font-family":
      return state.map((item) =>
        item.id === payload?.id
          ? {
              ...item,
              style: {
                ...item.style,
                fontFamily: payload.style?.fontFamily ?? item.style.fontFamily,
              },
            }
          : item
      );
    case "input-text":
      return state.map((item) =>
        item.id === payload.id ? { ...item, value: payload.text } : item
      );
    default:
      return state;
  }
};
