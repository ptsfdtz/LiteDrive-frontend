import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";
import Login from "./components/Login/Login";
import Register from "./components/Register/Register";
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

// AppContent 组件包含路由和业务逻辑
function AppContent() {
  const navigate = useNavigate();

  const handleLogin = async (data: LoginFormData) => {
    console.log("Login attempt:", data);
    // TODO: 实现实际的登录逻辑
    // 这里应该调用API进行用户认证
    try {
      // 模拟API调用
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // 登录成功后的处理
      message.success("登录成功！");

      // TODO: 保存用户token、跳转到主页面等
      if (data.rememberMe) {
        localStorage.setItem("rememberMe", "true");
      }
    } catch (error) {
      console.error("Login failed:", error);
      message.error("登录失败，请检查您的凭据！");
    }
  };

  const API_BASE = import.meta.env.VITE_API_BASE_URL || "";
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
        message.error("注册失败：" + (err.message || "请检查输入或稍后重试"));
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
