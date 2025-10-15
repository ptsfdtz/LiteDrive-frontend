import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import FileUpload from "./components/FileUpload";
import FileDetail from "./components/FileDetail";
import FileDownload from "./components/FileDownload";
import FileDelete from "./components/FileDelete";
import FolderCreate from "./components/FolderCreate";
import styles from "./Dashboard.module.css";
interface FileItem {
  id: number;
  name: string;
  type: string;
  size: number;
  created_at: string;
  updated_at: string;
  is_dir?: boolean;
  path?: string;
}

const Dashboard: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [files, setFiles] = useState<FileItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const path = searchParams.get("path") || "/";
  const [page] = useState(1);
  const [limit] = useState(20);
  const [detailId, setDetailId] = useState<number | null>(null);

  useEffect(() => {
    const fetchFiles = async () => {
      setLoading(true);
      setError(null);
      try {
        const token =
          localStorage.getItem("token") || sessionStorage.getItem("token");
        const params = new URLSearchParams({
          path,
          page: String(page),
          limit: String(limit),
        });
        const res = await fetch(`/v1/files?${params.toString()}`, {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
          },
        });
        if (!res.ok) throw new Error(await res.text());
        const data = await res.json();
        setFiles(Array.isArray(data.files) ? data.files : []);
      } catch (e: unknown) {
        setError((e as Error)?.message || "获取文件列表失败");
      } finally {
        setLoading(false);
      }
    };
    fetchFiles();
  }, [path, page, limit]);

  const fetchFiles = async () => {
    setLoading(true);
    setError(null);
    try {
      const token =
        localStorage.getItem("token") || sessionStorage.getItem("token");
      const params = new URLSearchParams({
        path,
        page: String(page),
        limit: String(limit),
      });
      const res = await fetch(`/v1/files?${params.toString()}`, {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setFiles(Array.isArray(data.files) ? data.files : []);
    } catch (e: undefined | unknown) {
      setError((e as Error)?.message || "获取文件列表失败");
    } finally {
      setLoading(false);
    }
  };

  const handleFolderClick = (folderPath: string) => {
    setSearchParams({ path: folderPath });
  };

  const handleGoBack = () => {
    const parts = path.split("/").filter(Boolean);
    if (parts.length > 1) {
      parts.pop();
      setSearchParams({ path: "/" + parts.join("/") });
    } else {
      setSearchParams({ path: "/" });
    }
  };

  return (
    <div style={{ padding: 32 }}>
      <h1>欢迎来到 LiteDrive 控制台</h1>
      <p>这里是你的个人云盘首页。</p>

      <div style={{ marginBottom: 16 }}>
        <strong>当前路径：</strong> {path}
        {path !== "/" && (
          <button onClick={handleGoBack} style={{ marginLeft: 16 }}>
            返回上级
          </button>
        )}
      </div>

      <FolderCreate currentPath={path} onSuccess={fetchFiles} />

      <h2>文件列表</h2>
      {loading && <div>加载中...</div>}
      {error && <div style={{ color: "red" }}>{error}</div>}
      <table
        border={1}
        cellPadding={8}
        style={{ width: "100%", marginTop: 16 }}
      >
        <thead>
          <tr>
            <th>名称</th>
            <th>大小</th>
            <th>创建时间</th>
            <th>更新时间</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {files.length === 0 && !loading ? (
            <tr>
              <td colSpan={5} style={{ textAlign: "center" }}>
                暂无文件
              </td>
            </tr>
          ) : (
            files.map((f) => (
              <tr key={f.id}>
                <td>
                  {f.is_dir ? (
                    <button
                      onClick={() =>
                        handleFolderClick(f.path || `${path}/${f.name}`)
                      }
                      className={styles.linkButton}
                    >
                      📁 {f.name}
                    </button>
                  ) : (
                    <span>📄 {f.name}</span>
                  )}
                </td>
                <td>{f.is_dir ? "-" : f.size}</td>
                <td>{f.created_at}</td>
                <td>{f.updated_at}</td>
                <td>
                  {!f.is_dir && (
                    <FileDownload fileId={f.id} fileName={f.name} />
                  )}
                  <button
                    style={{ marginLeft: 8 }}
                    onClick={() => setDetailId(f.id)}
                  >
                    详情
                  </button>
                  <span style={{ marginLeft: 8 }}>
                    <FileDelete
                      fileId={f.id}
                      fileName={f.name}
                      onSuccess={fetchFiles}
                    />
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      <FileUpload path={path} onSuccess={fetchFiles} />
      {detailId !== null && (
        <div
          style={{
            position: "fixed",
            left: 0,
            top: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.3)",
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <FileDetail fileId={detailId} onClose={() => setDetailId(null)} />
        </div>
      )}
    </div>
  );
};

export default Dashboard;
