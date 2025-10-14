import React, { useEffect, useState } from "react";
import FileDownload from "./FileDownload";

interface FileDetailProps {
  fileId: number;
  onClose: () => void;
}

interface FileDetailData {
  id: number;
  name: string;
  type: string;
  size: number;
  created_at: string;
  updated_at: string;
  path: string;
  mime: string;
  storage_path: string;
  is_dir: boolean;
  is_public: boolean;
  [key: string]: unknown;
}

const FileDetail: React.FC<FileDetailProps> = ({ fileId, onClose }) => {
  const [data, setData] = useState<FileDetailData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      setError(null);
      try {
        const token =
          localStorage.getItem("token") || sessionStorage.getItem("token");
        const res = await fetch(`/v1/files/${fileId}`, {
          headers: { Authorization: token ? `Bearer ${token}` : "" },
        });
        if (!res.ok) throw new Error(await res.text());
        setData(await res.json());
      } catch (e: undefined | unknown) {
        setError((e as Error)?.message || "获取文件详情失败");
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [fileId]);

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: 16,
        background: "#fff",
        borderRadius: 8,
        maxWidth: 480,
      }}
    >
      <button onClick={onClose} style={{ float: "right" }}>
        关闭
      </button>
      <h3>文件详情</h3>
      {loading && <div>加载中...</div>}
      {error && <div style={{ color: "red" }}>{error}</div>}
      {data && (
        <table style={{ width: "100%" }}>
          <tbody>
            {Object.entries(data).map(([k, v]) => (
              <tr key={k}>
                <td style={{ fontWeight: "bold", width: 120 }}>{k}</td>
                <td>{String(v)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {data && (
        <FileDownload fileId={data.id} fileName={data.name}>
          下载文件
        </FileDownload>
      )}
    </div>
  );
};

export default FileDetail;
