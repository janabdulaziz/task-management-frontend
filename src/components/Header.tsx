import React from "react";
import logo from "../assets/images.png";

const Header: React.FC = () => {
    return (
        <header
            style={{
                width: "100%",
                background: "#fff",
                borderBottom: "1px solid #ddd",
                padding: "12px 20px",
            }}
        >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <img
                    src={logo}
                    alt="SITE Logo"
                    style={{ width: 90, height: 90, objectFit: "contain" }}
                />
                <h3 style={{ margin: 5, fontWeight: 700, fontSize: "20px" }}>
                    Tasks Management
                </h3>
            </div>
        </header>
    );
};

export default Header;
