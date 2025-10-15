import React, { useState } from "react";
import { message } from "antd";

interface FolderCreateProps {
  currentPath: string;
  onSuccess?: () => void;
}

const FolderCreate: React.FC<FolderCreateProps> = ({
  currentPath,
  onSuccess,
}) => {
  const [folderName, setFolderName] = useState("");
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCreate = async () => {
    if (!folderName.trim()) {
      setError("请输入文件夹名称");
      return;
    }

    setCreating(true);
    setError(null);
    try {
      const token =
        localStorage.getItem("token") || sessionStorage.getItem("token");
      const res = await fetch("/v1/folders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? `Bearer ${token}` : "",
        },
        body: JSON.stringify({
          name: folderName,
          path: currentPath,
          parent_id: 0,
          description: "",
          is_public: false,
        }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText);
      }

      message.success("文件夹创建成功！");
      setFolderName("");
      if (onSuccess) onSuccess();
    } catch (e: unknown) {
      setError((e as Error)?.message || "创建文件夹失败");
    } finally {
      setCreating(false);
    }
  };

  return (
    <div
      style={{
        marginBottom: 16,
        padding: 16,
        border: "1px solid #eee",
        borderRadius: 8,
      }}
    >
      <h3>创建文件夹</h3>
      <input
        type="text"
        value={folderName}
        onChange={(e) => setFolderName(e.target.value)}
        placeholder="输入文件夹名称"
        disabled={creating}
        style={{ marginRight: 8, padding: "4px 8px", width: 200 }}
      />
      <button onClick={handleCreate} disabled={creating || !folderName.trim()}>
        {creating ? "创建中..." : "创建文件夹"}
      </button>
      {error && <div style={{ color: "red", marginTop: 8 }}>{error}</div>}
    </div>
  );
};

export default FolderCreate;
