import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

import Login from "./components/Login/Login";
import Register from "./components/Register/Register";
import Dashboard from "./components/Dashboard/Dashboard";
import RequireAuth from "./components/Auth/RequireAuth";
import { message } from "antd";
import "./App.css";

interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

interface RegisterFormData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
}

function AppContent() {
  const navigate = useNavigate();
  const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

  const handleLogin = async (data: LoginFormData) => {
    try {
      const res = await fetch(`${API_BASE}/v1/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
        }),
      });

      if (res.ok) {
        const body = (await res.json().catch(() => ({}))) as {
          token?: string;
        };
        if (body?.token) {
          // 记住我：使用 localStorage；否则使用 sessionStorage
          if (data.rememberMe) {
            localStorage.setItem("token", body.token);
          } else {
            sessionStorage.setItem("token", body.token);
          }
          await message.success("登录成功！", 1);
          navigate("/dashboard");
        } else {
          message.warning("登录成功，但未返回 token");
        }
      } else {
        const err = (await res.json().catch(() => ({}))) as {
          error?: string;
          message?: string;
        };
        message.error(
          "登录失败：" + (err?.error || err?.message || res.statusText)
        );
      }
    } catch (error) {
      message.error("网络错误，登录失败" + error);
    }
  };

  const handleRegister = async (data: RegisterFormData) => {
    try {
      const res = await fetch(`${API_BASE}/v1/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: data.username,
          email: data.email,
          password: data.password,
          nickname: data.username, // 用用户名作为昵称
        }),
      });
      if (res.ok) {
        message.success("注册成功！请查收邮箱验证邮件。");
        // 注册成功后跳转到登录页面
        navigate("/login");
      } else {
        const err = await res.json().catch(() => ({}));
        let msg = err.message || "请检查输入或稍后重试";
        if (
          (err.error &&
            typeof err.error === "string" &&
            err.error.includes("UNIQUE constraint failed: users.email")) ||
          (msg && msg.includes("UNIQUE constraint failed: users.email"))
        ) {
          msg = "该邮箱已被注册，请直接登录或找回密码。";
        }
        message.error("注册失败：" + msg);
      }
    } catch (error) {
      message.error("网络错误，注册失败" + error);
    }
  };

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login onLogin={handleLogin} />} />
      <Route
        path="/register"
        element={<Register onRegister={handleRegister} />}
      />
      {/* 受保护路由：未登录自动跳转到 /login */}
      <Route
        path="/dashboard"
        element={
          <RequireAuth>
            <Dashboard />
          </RequireAuth>
        }
      />
      {/* 未来其他需要登录的页面也可用 RequireAuth 包裹 */}
    </Routes>
  );
}

// App 组件提供路由器上下文
function App() {
  return (
    <div className="App">
      <Router>
        <AppContent />
      </Router>
    </div>
  );
}

export default App;
