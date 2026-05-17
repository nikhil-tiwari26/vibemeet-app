import React, { useContext, useState } from 'react';
import withAuth from '../utils/withAuth';
import { useNavigate } from 'react-router-dom';
import "../App.css";
import { Button, IconButton, TextField } from '@mui/material';
import RestoreIcon from '@mui/icons-material/Restore';
import { AuthContext } from '../contexts/AuthContexts.js';

function HomeComponent() {

    const navigate = useNavigate();
    const [meetingCode, setMeetingCode] = useState("");

    const { addToUserHistory, setUserData } = useContext(AuthContext);

    // 🔥 Join Call
    const handleJoinVideoCall = async () => {
        if (!meetingCode.trim()) {
            alert("Please enter a meeting code");
            return;
        }

        try {
            await addToUserHistory(meetingCode);
            navigate(`/${meetingCode}`);
        } catch (error) {
            console.error("Error joining meeting:", error);
        }
    };

    // 🔥 Logout
    const handleLogout = () => {
        localStorage.removeItem("token");
        setUserData(null); // clear context
        navigate("/auth");
    };

    return (
        <>
            {/* 🔹 Navbar */}
            <div className="navBar">
                <div style={{ display: "flex", alignItems: "center" }}>
                    <h2>QuickMeet</h2>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    
                    {/* History */}
                    <IconButton onClick={() => navigate("/history")}>
                        <RestoreIcon />
                    </IconButton>
                    <p onClick={() => navigate("/history")}>History</p>

                    {/* Logout */}
                    <Button onClick={handleLogout}  color="error">
                        Logout
                    </Button>
                </div>
            </div>

            {/* 🔹 Main Section */}
            <div className="meetContainer">

                {/* Left Panel */}
                <div className="leftPanel">
                    <div>
                        <h2>
                            Your Space for Smooth Video Conversations
                        </h2>

                        <div style={{ display: 'flex', gap: "10px", marginTop: "20px" }}>

                            {/* Input */}
                            <TextField
                                value={meetingCode}
                                onChange={(e) => setMeetingCode(e.target.value)}
                                label="Meeting Code"
                                variant="outlined"
                            />

                            {/* Join Button */}
                            <Button
                                onClick={handleJoinVideoCall}
                                variant='contained'
                            >
                                Join
                            </Button>

                        </div>
                    </div>
                </div>

                {/* Right Panel */}
                <div className='rightPanel'>
                    <img src='/logo3.png' alt="logo" />
                </div>
            </div>
        </>
    );
}

export default withAuth(HomeComponent);