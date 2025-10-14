import React, { useRef, useState } from "react";

interface FileUploadProps {
  path?: string;
  parentId?: number;
  onSuccess?: () => void;
}

const FileUpload: React.FC<FileUploadProps> = ({
  path = "/documents",
  parentId = 0,
  onSuccess,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [description, setDescription] = useState("");
  const [isPublic] = useState(true);
  const [overwrite] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setUploading(true);
    await uploadFile(file);
  };

  const uploadFile = async (file: File) => {
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("path", path);
      formData.append("description", description);
      formData.append("is_public", String(isPublic));
      formData.append("parent_id", String(parentId));
      // 其他参数可按需添加
      const token =
        localStorage.getItem("token") || sessionStorage.getItem("token");
      const res = await fetch(
        `/v1/files/upload?overwrite=${overwrite}&parent_id=${parentId}`,
        {
          method: "POST",
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
          },
          body: formData,
        }
      );
      if (!res.ok) throw new Error(await res.text());
      if (onSuccess) onSuccess();
      if (fileInputRef.current) fileInputRef.current.value = "";
      setDescription("");
      setError(null);
      alert("上传成功！");
    } catch (e: undefined | unknown) {
      setError((e as Error)?.message || "上传失败");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div
      style={{
        marginBottom: 24,
        border: "1px solid #eee",
        padding: 16,
        borderRadius: 8,
      }}
    >
      <h3>上传文件</h3>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        disabled={uploading}
      />
      {uploading && <span style={{ marginLeft: 10 }}>上传中...</span>}
      {error && <div style={{ color: "red", marginTop: 8 }}>{error}</div>}
    </div>
  );
};

export default FileUpload;
