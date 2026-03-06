import React, { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className="auth-layout">
      <div className="auth-bg">
        <div className="auth-blob auth-blob--1"></div>
        <div className="auth-blob auth-blob--2"></div>
        <div className="auth-blob auth-blob--3"></div>
      </div>
      <div className="auth-container">
        <div className="auth-brand">
          <div className="auth-logo">V</div>
          <div>
            <div className="auth-brand-name">VANLOKA</div>
            <div className="auth-brand-sub">ADMIN PANEL</div>
          </div>
        </div>
        <div className="auth-card">{children}</div>
      </div>
    </div>
  );
};

export default AuthLayout;
