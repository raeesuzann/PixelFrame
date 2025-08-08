import { RiImage2Line, RiImageAddLine } from "react-icons/ri";
import { RxCross2 } from "react-icons/rx";
import { IBackgroundImage } from "../interfaces/types";

interface BackgroundImageProps {
  backgroundImage: IBackgroundImage;
  setBackgroundImage: React.Dispatch<React.SetStateAction<IBackgroundImage>>;
}

function BackgroundImage({
  backgroundImage,
  setBackgroundImage,
}: BackgroundImageProps) {
  const handleAddImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const file = e.target.files[0];

      const fileReader = new FileReader();
      fileReader.readAsDataURL(file);
      fileReader.onload = function () {
        setBackgroundImage({
          name: file.name,
          image: fileReader.result as string,
          opacity: backgroundImage.opacity,
          isActive: backgroundImage.isActive,
        });
      };
    }

    e.target.value = "";
  };

  const handleClearImage = () =>
    setBackgroundImage({ name: "", image: "", opacity: 1, isActive: false });

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 4,
      }}
    >
      <input
        type="checkbox"
        name="isImageActive"
        id="isImageActive"
        checked={backgroundImage.isActive}
        onChange={() =>
          setBackgroundImage((prev) => ({
            ...prev,
            isActive: !prev.isActive,
          }))
        }
      />
      <input
        type="number"
        style={{ width: "2.5rem" }}
        min={0}
        max={1}
        step={0.1}
        value={backgroundImage.opacity}
        disabled={!backgroundImage.image}
        onChange={(e) =>
          setBackgroundImage((prev) => ({
            ...prev,
            opacity: +e.target.value,
          }))
        }
      />

      <label
        htmlFor="background-image"
        style={{
          border: "1px solid black",
          padding: "0.5px 0.2rem",
          fontSize: "0.75rem",
          cursor: "pointer",
          textWrap: "nowrap",
        }}
      >
        {backgroundImage.name.length > 0 ? (
          <span
            style={{
              backgroundColor: "lightgoldenrodyellow",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 4,
            }}
          >
            <RiImage2Line size={18} /> {backgroundImage.name}
          </span>
        ) : (
          <span
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 4, 
            }}
          >
            <RiImageAddLine size={18} /> Background Image
          </span>
        )}
      </label>

      <input
        id="background-image"
        type="file"
        style={{ width: "200px", display: "none" }}
        accept=".jpg,.jpeg,.png"
        onChange={handleAddImage}
      />

      {backgroundImage.image && (
        <span
          id="clear-image"
          role="none"
          style={{
            color: "red",
            cursor: "pointer",
            border: "1px solid red",
            padding: "2px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
          onClick={handleClearImage}
        >
          <RxCross2 />
        </span>
      )}
    </div>
  );
}

export default BackgroundImage;
