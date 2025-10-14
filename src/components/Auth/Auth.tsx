import React, { useState } from "react";
import { message } from "antd";
import Login from "../Login/Login";
import Register from "../Register/Register";
import styles from "./Auth.module.css";

type AuthMode = "login" | "register";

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

const Auth: React.FC = () => {
  const [authMode, setAuthMode] = useState<AuthMode>("login");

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
        setAuthMode("login");
      } else {
        const err = await res.json().catch(() => ({}));
        message.error("注册失败：" + (err.message || "请检查输入或稍后重试"));
      }
    } catch (error) {
      message.error("网络错误，注册失败" + error);
    }
  };

  const switchToRegister = () => {
    setAuthMode("register");
  };

  const switchToLogin = () => {
    setAuthMode("login");
  };

  return (
    <div className={styles.authContainer}>
      {authMode === "login" ? (
        <Login onLogin={handleLogin} onSwitchToRegister={switchToRegister} />
      ) : (
        <Register onRegister={handleRegister} onSwitchToLogin={switchToLogin} />
      )}
    </div>
  );
};

export default Auth;
