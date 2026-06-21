import React from "react";
import { Button, Tooltip, Space } from "antd";
import { UndoOutlined, RedoOutlined } from "@ant-design/icons";
import { useBundleStore } from "../store/bundleStore";



const UndoRedoControls: React.FC = () => {
  const undo = useBundleStore((s) => s.undo);
  const redo = useBundleStore((s) => s.redo);
  const canUndo = useBundleStore((s) => s.past.length > 0);
  const canRedo = useBundleStore((s) => s.future.length > 0);

  return (
    <Space size={4}>
      <Tooltip title={canUndo ? "Undo last change" : "Nothing to undo"}>
        <Button
          size="small"
          icon={<UndoOutlined />}
          onClick={undo}
          disabled={!canUndo}
          aria-label="Undo"
          aria-disabled={!canUndo}
          className="undo-redo-btn"
        />
      </Tooltip>
      <Tooltip title={canRedo ? "Redo last change" : "Nothing to redo"}>
        <Button
          size="small"
          icon={<RedoOutlined />}
          onClick={redo}
          disabled={!canRedo}
          aria-label="Redo"
          aria-disabled={!canRedo}
          className="undo-redo-btn"
        />
      </Tooltip>
    </Space>
  );
};

export default UndoRedoControls;
