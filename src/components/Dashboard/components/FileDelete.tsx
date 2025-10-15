import React from "react";
import { message, Modal } from "antd";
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
    Modal.confirm({
      title: `确定要删除文件"${fileName}"吗？`,
      content: "此操作不可撤销。",
      okText: "确定",
      okType: "danger",
      cancelText: "取消",
      onOk: async () => {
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
            message.error(`删除失败: ${error}`);
            return;
          }
          message.success("文件删除成功！");
          if (onSuccess) onSuccess();
        } catch (error) {
          message.error(`删除失败: ${error}`);
        }
      },
    });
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
