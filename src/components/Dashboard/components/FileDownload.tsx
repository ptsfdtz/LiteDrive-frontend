import React from "react";
import { message } from "antd";
interface FileDownloadProps {
  fileId: number;
  fileName: string;
  children?: React.ReactNode;
}

const FileDownload: React.FC<FileDownloadProps> = ({
  fileId,
  fileName,
  children,
}) => {
  const handleDownload = async () => {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");
    const url = `/v1/files/${fileId}/download`;
    const res = await fetch(url, {
      headers: { Authorization: token ? `Bearer ${token}` : "" },
    });
    if (!res.ok) {
      message.error("下载失败");
      return;
    }
    const blob = await res.blob();
    const a = document.createElement("a");
    a.href = window.URL.createObjectURL(blob);
    a.download = fileName;
    a.click();
    window.URL.revokeObjectURL(a.href);
  };
  return <button onClick={handleDownload}>{children || "下载"}</button>;
};

export default FileDownload;
