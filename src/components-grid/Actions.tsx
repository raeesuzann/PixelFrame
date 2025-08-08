import { BiSave } from "react-icons/bi";
import { FaPowerOff } from "react-icons/fa";
import { MdUpdate } from "react-icons/md";
import { RiDownloadCloudFill } from "react-icons/ri";
import { TiDelete } from "react-icons/ti";
import { VscPreview } from "react-icons/vsc";

interface ActionsProps {
  handlePreview: () => void;
  handleSave: () => Promise<void>;
  handleLoad: () => Promise<void>;
  handleUpdate: () => Promise<void>;
  handleDelete: () => Promise<void>;
}

function Actions({
  handlePreview,
  handleSave,
  handleLoad,
  handleUpdate,
  handleDelete,
}: ActionsProps) {
  return (
    <div id="actions" style={{ display: "flex", gap: 4 }}>
      <button type="button" onClick={handlePreview} id="action-button">
        <VscPreview size={16} />
        <span>Preview</span>
      </button>
      <button type="button" onClick={handleSave} id="action-button">
        <BiSave size={16} />
        <span>Save</span>
      </button>
      <button type="button" onClick={handleLoad} id="action-button">
        <RiDownloadCloudFill size={16} />
        <span>Load</span>
      </button>
      <button type="button" onClick={handleUpdate} id="action-button">
        <MdUpdate size={16} />
        <span>Update</span>
      </button>
      <button type="button" onClick={handleDelete} id="action-button">
        <TiDelete size={16} />
        <span>Delete</span>
      </button>
      <a id="action-button-delete" href="/PUBLIC/Default.aspx">
        <FaPowerOff />
        <span>Exit</span>
      </a>
    </div>
  );
}

export default Actions;
