'use client';

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
} from "react";
import { Transformer } from "markmap-lib";
import { Markmap } from "markmap-view";

export type MarkmapViewRef = {
  /** Exporta el gráfico actual como archivo .svg */
  exportSVG: () => void;
  /** Reajusta el gráfico al tamaño del contenedor */
  fit: () => void;
};

type Props = { markdown: string };

const MarkmapView = forwardRef<MarkmapViewRef, Props>(({ markdown }, ref) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const mmRef = useRef<Markmap | null>(null);
  const transformer = useMemo(() => new Transformer(), []);

  useImperativeHandle(ref, () => ({
    exportSVG: () => {
      if (!svgRef.current) return;
      const svg = svgRef.current.outerHTML;
      const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "markmap.svg";
      a.click();
      URL.revokeObjectURL(url);
    },
    fit: () => {
      mmRef.current?.fit();
    },
  }));

  // Crear/actualizar markmap
  useEffect(() => {
    if (!svgRef.current) return;
    if (!mmRef.current) {
      mmRef.current = Markmap.create(svgRef.current);
    }
    const { root } = transformer.transform(markdown);
    mmRef.current.setData(root);
    mmRef.current.fit();
  }, [markdown, transformer]);

  // Ajustar al redimensionar la ventana
  useEffect(() => {
    const onResize = () => mmRef.current?.fit();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return <svg ref={svgRef} style={{ width: "100%", height: "100vh" }} />;
});

MarkmapView.displayName = "MarkmapView";
export default MarkmapView;
