import React, {
  Children,
  isValidElement,
  ReactElement,
  ReactNode,
  cloneElement,
  useMemo,
  CSSProperties,
} from "react";

import isMediaElement from "../utils/isMediaElement";
import adjustColor from "../utils/adjustColor";

type SkeletonProps = {
  children: ReactNode;
  lightenBy?: number;
  baseColor?: string;
  textAsBlock?: boolean;
};

export function Skeleton({
  children,
  lightenBy = 0.3,
  baseColor,// = "#e0e0e0",
  textAsBlock = true,
}: SkeletonProps) {
  const useBaseColor = baseColor !== undefined;

  const skeletonColor: string | undefined = useBaseColor
    ? useMemo(() => adjustColor(baseColor!, lightenBy), [baseColor, lightenBy])
    : undefined;

  /** 🔹 Renderizza testo semplice (stringa o numero) */
  const renderText = (
    value: string | number,
    index: number,
    parentColor?: string
  ) => {
    const textColor = useBaseColor
      ? skeletonColor
      : parentColor ? adjustColor(parentColor, lightenBy) : skeletonColor;

    console.log("parentColor", parentColor);

    return (
      <span
        key={index}
        style={{
          display: textAsBlock ? "block" : "inline-block",
          backgroundColor: textColor,
          borderRadius: 4,
          height: "1em",
          width: textAsBlock ? "100%" : `${String(value).length}ch`,
        }}
      />
    );
  };

  /** 🔹 Renderizza media element (img, video, svg, ecc.) */
  const renderMedia = (element: ReactElement, index: number) => (
    <div
      key={index}
      style={{
        backgroundColor: useBaseColor ? baseColor : skeletonColor,
        borderRadius: 6,
        width: element.props.width || "100%",
        height: element.props.height || 200,
      }}
    />
  );

  /** 🔹 Renderizza elemento HTML standard */
  const renderHTMLElement = (element: ReactElement, index: number) => {
    const originalStyle = element.props?.style || {};
    const ref = React.createRef<HTMLElement>();

    // 👇 wrapper che legge il colore calcolato
    const Wrapper = () => {
      const [computedColor, setComputedColor] = React.useState<string>();

      React.useEffect(() => {
        if (ref.current) {
          const style = window.getComputedStyle(ref.current);
          setComputedColor(style.color);
        }
      }, []);

      return cloneElement(element, {
        key: index,
        ref,
        children: Children.map(element.props.children, (child, i) =>
          renderChild(child, i, computedColor || originalStyle.color)
        ),
        style: {
          ...originalStyle,
          backgroundColor: useBaseColor ? baseColor : originalStyle.backgroundColor,
        } as CSSProperties,
      });
    };

    return <Wrapper key={index} />;
  };

  /** 🔹 Renderizza componente custom */
  const renderCustomComponent = (element: ReactElement, index: number) =>
    cloneElement(element, {
      key: index,
      children: Children.map(element.props.children, renderChild),
    });


  /** 🔹 Dispatcher principale */
  const renderChild = (
    child: ReactNode,
    index: number,
    parentColor?: string
  ): ReactNode => {
    // if child is string or number, render as text
    if (typeof child === "string" || typeof child === "number") {
      console.log(parentColor)
      return renderText(child, index, parentColor);
    }

    // if child is a valid React element
    if (isValidElement(child)) {
      const element = child as ReactElement;

      if (isMediaElement(element)) return renderMedia(element, index);
      if (typeof element.type === "string")
        return renderHTMLElement(element, index);
      if (element.props?.children)
        return renderCustomComponent(element, index);

      return element;
    }

    return child;
  };

  return <>{Children.map(children, renderChild)}</>;
}
