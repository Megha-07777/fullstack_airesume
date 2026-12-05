import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

import {
    User,
    Lock,
    Palette,
    ShieldCheck,
    LogOut,
    ArrowLeft,
    Mail,
    Sun,
    Moon,
    Settings as SettingsIcon,
    Save,
    CheckCircle,
    AlertCircle,
    Sparkles,
    Edit3
} from "lucide-react";

function Settings() {
    const navigate = useNavigate();

    const [user, setUser] = useState({});
    const [name, setName] = useState("");
    const [editing, setEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [darkMode, setDarkMode] = useState(
        localStorage.getItem("resumeai-theme") === "dark"
    );

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");

    const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

    useEffect(() => {
        if (!token) {
            navigate("/login");
            return;
        }

        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await API.get("/auth/profile");

            const profile = response.data.user;

            setUser(profile);
            setName(profile.name || "");

            const storage = localStorage.getItem("token")
                ? localStorage
                : sessionStorage;

            storage.setItem("user", JSON.stringify(profile));

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to load profile information."
            );
            setMessageType("error");

        } finally {
            setLoading(false);
        }
    };

    const handleSaveProfile = async () => {
        if (!name.trim()) {
            setMessage("Please enter your full name.");
            setMessageType("error");
            return;
        }

        try {
            setSaving(true);
            setMessage("");

            const response = await API.put(
                "/auth/profile",
                { name: name.trim() }
            );

            const updatedUser = response.data.user;

            setUser(updatedUser);
            setName(updatedUser.name);
            setEditing(false);

            const storage = localStorage.getItem("token")
                ? localStorage
                : sessionStorage;

            storage.setItem(
                "user",
                JSON.stringify(updatedUser)
            );

            setMessage("Profile updated successfully!");
            setMessageType("success");

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to update profile."
            );
            setMessageType("error");

        } finally {
            setSaving(false);
        }
    };

    // GLOBAL THEME TOGGLE
    const toggleTheme = () => {
        const newTheme = darkMode ? "light" : "dark";

        setDarkMode(newTheme === "dark");

        localStorage.setItem("resumeai-theme", newTheme);

        document.documentElement.setAttribute(
            "data-theme",
            newTheme
        );
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");

        navigate("/login");
    };

    const dark = darkMode;

    const styles = {
        page: {
            minHeight: "100vh",
            padding: "35px 20px",
            background: dark ? "#111827" : "#f5f6ff",
            color: dark ? "#f9fafb" : "#1f2937",
            fontFamily: "Arial, sans-serif",
            transition: "0.3s ease"
        },

        container: {
            maxWidth: "1050px",
            margin: "0 auto"
        },

        header: {
            display: "flex",
            alignItems: "center",
            gap: "18px",
            marginBottom: "30px"
        },

        backButton: {
            width: "45px",
            height: "45px",
            border: "none",
            borderRadius: "12px",
            background: dark ? "#374151" : "#ffffff",
            color: dark ? "white" : "#4f46e5",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
        },

        card: {
            background: dark ? "#1f2937" : "#ffffff",
            padding: "27px",
            borderRadius: "18px",
            marginBottom: "22px",
            boxShadow: dark
                ? "none"
                : "0 5px 25px rgba(0,0,0,0.045)",
            border: dark
                ? "1px solid #374151"
                : "1px solid #eef0f8"
        },

        sectionTitle: {
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "19px",
            fontWeight: "700",
            marginBottom: "23px"
        },

        button: {
            padding: "11px 19px",
            border: "none",
            borderRadius: "10px",
            background: "linear-gradient(120deg, #4f46e5, #7c3aed)",
            color: "white",
            cursor: "pointer",
            fontWeight: "600",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px"
        },

        input: {
            width: "100%",
            maxWidth: "500px",
            padding: "13px 15px",
            borderRadius: "10px",
            border: `1px solid ${dark ? "#4b5563" : "#dfe3f0"}`,
            background: dark ? "#111827" : "#f9fafb",
            color: dark ? "white" : "#1f2937",
            fontSize: "15px",
            outline: "none",
            boxSizing: "border-box"
        },

        row: {
            padding: "17px 0",
            borderTop: `1px solid ${dark ? "#374151" : "#e5e7eb"}`
        },

        label: {
            fontSize: "13px",
            color: dark ? "#9ca3af" : "#6b7280",
            marginBottom: "8px"
        }
    };

    if (loading) {
        return (
            <div style={{
                ...styles.page,
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
            }}>
                <h3>Loading your settings...</h3>
            </div>
        );
    }

    return (
        <div style={styles.page}>
            <div style={styles.container}>

                {/* HEADER */}
                <div style={styles.header}>
                    <button
                        style={styles.backButton}
                        onClick={() => navigate("/dashboard")}
                    >
                        <ArrowLeft size={21} />
                    </button>

                    <div>
                        <h1 style={{ margin: 0, fontSize: "30px" }}>
                            Settings
                        </h1>

                        <p style={{
                            color: dark ? "#9ca3af" : "#6b7280",
                            marginTop: "7px"
                        }}>
                            Manage your account and preferences.
                        </p>
                    </div>
                </div>

                {/* BANNER */}
                <div style={{
                    background: "linear-gradient(120deg, #4f46e5, #9333ea)",
                    padding: "30px",
                    borderRadius: "20px",
                    color: "white",
                    marginBottom: "28px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                }}>
                    <div>
                        <div style={{
                            display: "flex",
                            gap: "8px",
                            alignItems: "center"
                        }}>
                            <Sparkles size={19} />
                            RESUMEAI ACCOUNT
                        </div>

                        <h2 style={{ fontSize: "27px" }}>
                            Welcome, {user.name || "User"}!
                        </h2>

                        <p>Manage your personal account settings.</p>
                    </div>

                    <SettingsIcon size={60} />
                </div>

                {/* ALERT MESSAGE */}
                {message && (
                    <div style={{
                        padding: "14px",
                        borderRadius: "10px",
                        marginBottom: "20px",
                        background: messageType === "success"
                            ? "#dcfce7"
                            : "#fee2e2",
                        color: messageType === "success"
                            ? "#166534"
                            : "#991b1b",
                        display: "flex",
                        alignItems: "center",
                        gap: "10px"
                    }}>
                        {messageType === "success"
                            ? <CheckCircle size={19} />
                            : <AlertCircle size={19} />
                        }
                        {message}
                    </div>
                )}

                {/* PROFILE */}
                <div style={styles.card}>
                    <div style={styles.sectionTitle}>
                        <User color="#6366f1" size={23} />
                        Profile Information
                    </div>

                    <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "18px",
                        marginBottom: "25px"
                    }}>
                        <div style={{
                            width: "75px",
                            height: "75px",
                            borderRadius: "50%",
                            background: "linear-gradient(135deg, #6366f1, #a855f7)",
                            color: "white",
                            fontSize: "27px",
                            fontWeight: "bold",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            overflow: "hidden"
                        }}>
                            {user.profilePicture ? (
                                <img
                                    src={user.profilePicture}
                                    alt="Profile"
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover"
                                    }}
                                />
                            ) : (
                                (user.name || "U").charAt(0).toUpperCase()
                            )}
                        </div>

                        <div>
                            <h3 style={{ margin: "0 0 6px" }}>
                                {user.name}
                            </h3>

                            <span style={{
                                color: dark ? "#9ca3af" : "#6b7280"
                            }}>
                                ResumeAI Member
                            </span>
                        </div>
                    </div>

                    <div style={styles.row}>
                        <p style={styles.label}>FULL NAME</p>

                        {editing ? (
                            <input
                                style={styles.input}
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                maxLength={60}
                                placeholder="Enter your full name"
                            />
                        ) : (
                            <strong>{user.name}</strong>
                        )}
                    </div>

                    <div style={styles.row}>
                        <p style={styles.label}>EMAIL ADDRESS</p>

                        <div style={{
                            display: "flex",
                            gap: "10px",
                            alignItems: "center"
                        }}>
                            <Mail size={17} color="#6366f1" />
                            <strong>{user.email}</strong>
                        </div>

                        <p style={{
                            fontSize: "12px",
                            color: "#9ca3af"
                        }}>
                            Email cannot be changed from this page.
                        </p>
                    </div>

                    <div style={{
                        display: "flex",
                        gap: "10px",
                        marginTop: "22px",
                        flexWrap: "wrap"
                    }}>
                        {editing ? (
                            <>
                                <button
                                    style={styles.button}
                                    onClick={handleSaveProfile}
                                    disabled={saving}
                                >
                                    <Save size={17} />
                                    {saving ? "Saving..." : "Save Changes"}
                                </button>

                                <button
                                    style={{
                                        ...styles.button,
                                        background: dark ? "#374151" : "#e5e7eb",
                                        color: dark ? "white" : "#374151"
                                    }}
                                    onClick={() => {
                                        setName(user.name || "");
                                        setEditing(false);
                                        setMessage("");
                                    }}
                                >
                                    Cancel
                                </button>
                            </>
                        ) : (
                            <button
                                style={styles.button}
                                onClick={() => {
                                    setEditing(true);
                                    setMessage("");
                                }}
                            >
                                <Edit3 size={17} />
                                Edit Profile
                            </button>
                        )}
                    </div>
                </div>

                {/* APPEARANCE */}
                <div style={styles.card}>
                    <div style={styles.sectionTitle}>
                        <Palette color="#6366f1" size={23} />
                        Appearance
                    </div>

                    <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "15px",
                        flexWrap: "wrap"
                    }}>
                        <div>
                            <strong>Display Theme</strong>
                            <p style={{
                                color: dark ? "#9ca3af" : "#6b7280",
                                fontSize: "14px"
                            }}>
                                Choose your preferred appearance.
                            </p>
                        </div>

                        <button
                            style={styles.button}
                            onClick={toggleTheme}
                        >
                            {dark ? <Sun size={17} /> : <Moon size={17} />}
                            {dark ? "Light Mode" : "Dark Mode"}
                        </button>
                    </div>
                </div>

                {/* SECURITY */}
                <div style={styles.card}>
                    <div style={styles.sectionTitle}>
                        <ShieldCheck color="#6366f1" size={23} />
                        Privacy & Security
                    </div>

                    <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center"
                    }}>
                        <div>
                            <strong>Account Protection</strong>
                            <p style={{
                                color: dark ? "#9ca3af" : "#6b7280",
                                fontSize: "14px"
                            }}>
                                Your account uses secure authentication.
                            </p>
                        </div>

                        <Lock color="#10b981" size={24} />
                    </div>

                    <div style={styles.row}>
                        <strong>Account Type</strong>
                        <p style={{
                            color: dark ? "#9ca3af" : "#6b7280"
                        }}>
                            {user.role === "admin" ? "Administrator" : "Standard User"}
                        </p>
                    </div>
                </div>

                {/* ACCOUNT ACTIONS */}
                <div style={styles.card}>
                    <div style={styles.sectionTitle}>
                        <SettingsIcon color="#6366f1" size={23} />
                        Account Actions
                    </div>

                    <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "15px",
                        flexWrap: "wrap"
                    }}>
                        <div>
                            <strong>Logout from ResumeAI</strong>
                            <p style={{
                                color: dark ? "#9ca3af" : "#6b7280",
                                fontSize: "14px"
                            }}>
                                Sign out of your account securely.
                            </p>
                        </div>

                        <button
                            onClick={handleLogout}
                            style={{
                                ...styles.button,
                                background: "#dc2626"
                            }}
                        >
                            <LogOut size={17} />
                            Logout
                        </button>
                    </div>
                </div>

                <p style={{
                    textAlign: "center",
                    color: "#9ca3af",
                    fontSize: "13px",
                    marginTop: "35px"
                }}>
                    ResumeAI © 2026 | Account Settings
                </p>

            </div>
        </div>
    );
}

export default Settings;