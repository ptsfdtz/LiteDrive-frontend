import React from "react";

interface FileDeleteProps {
  fileId: number;
  fileName: string;
  onSuccess?: () => void;
}

const FileDelete: React.FC<FileDeleteProps> = ({
  fileId,
  fileName,
  onSuccess,
}) => {
  const handleDelete = async () => {
    if (!confirm(`确定要删除文件"${fileName}"吗？此操作不可撤销。`)) {
      return;
    }

    try {
      const token =
        localStorage.getItem("token") || sessionStorage.getItem("token");
      const res = await fetch(`/v1/files/${fileId}`, {
        method: "DELETE",
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });

      if (!res.ok) {
        const error = await res.text();
        alert(`删除失败: ${error}`);
        return;
      }

      alert("文件删除成功！");
      if (onSuccess) onSuccess();
    } catch (error) {
      alert(`删除失败: ${error}`);
    }
  };

  return (
    <button
      onClick={handleDelete}
      style={{
        backgroundColor: "#ff4d4f",
        color: "white",
        border: "none",
        padding: "4px 8px",
        borderRadius: "4px",
      }}
    >
      删除
    </button>
  );
};

export default FileDelete;
