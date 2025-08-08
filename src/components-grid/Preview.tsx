interface PreviewProps {
  template: string;
  setPreview: React.Dispatch<React.SetStateAction<boolean>>;
}

function Preview({ template, setPreview }: PreviewProps) {
  return (
    <div
      style={{
        position: "absolute",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        inset: 0,
      }}
    >
      <div
        role="none"
        style={{
          backgroundColor: "#696767",
          opacity: 0.7,
          position: "absolute",
          inset: 0,
          zIndex: 9,
        }}
        onClick={() => setPreview(false)}
      />
      <div
        id="preview"
        style={{
          backgroundColor: "white",
          zIndex: 10,
          transform: "scale(0.7)",
        }}
        dangerouslySetInnerHTML={{ __html: template }}
      />
    </div>
  );
}

export default Preview;
