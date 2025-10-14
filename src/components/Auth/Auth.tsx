import React from "react";
import { Link } from "react-router-dom";
import styles from "./Auth.module.css";

const Auth: React.FC = () => {
  return (
    <div className={styles.authContainer}>
      <div>
        <p>请选择前往：</p>
        <p>
          <Link to="/login">登录</Link> 或 <Link to="/register">注册</Link>
        </p>
      </div>
    </div>
  );
};

export default Auth;
