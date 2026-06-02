import { useState } from "react";
import { useColorStore } from "../../store/colorstore";

export default function AddColorModal({ onClose }: { onClose: () => void }) {
  const addColor = useColorStore((s) => s.addColor);
  const [hex, setHex] = useState("");

  const isValidHex = /^#([0-9A-F]{3}){1,2}$/i.test(hex);

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Add Color</h2>

        <input
          placeholder="#ffaa00"
          value={hex}
          onChange={(e) => setHex(e.target.value)}
        />

        <div className="color-preview-box">
          {isValidHex ? (
            <div
              className="preview"
              style={{ background: hex }}
            />
          ) : (
            <span>No preview available</span>
          )}
        </div>

        <div className="modal-actions">
          <button
            disabled={!isValidHex}
            onClick={() => {
              addColor(hex);
              onClose();
            }}
          >
            Save
          </button>
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
