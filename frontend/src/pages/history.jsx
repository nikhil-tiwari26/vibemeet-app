import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContexts.js';
import { useNavigate } from 'react-router-dom';
import {
    Card,
    CardContent,
    Typography,
    IconButton,
    CircularProgress
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';

export default function History() {

    const { getHistoryOfUser } = useContext(AuthContext);
    const [meetings, setMeetings] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    // Fetch history
    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const history = await getHistoryOfUser();
                setMeetings(history || []);
            } catch (error) {
                console.error("Error fetching history:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, []);

    //  Format date
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("en-GB"); // dd/mm/yyyy
    };

    return (
        <div style={{ padding: "20px" }}>

            {/* 🔹 Home Button */}
            <IconButton onClick={() => navigate("/home")}>
                <HomeIcon />
            </IconButton>

            <h2>Your Meeting History</h2>

            {/* 🔹 Loading */}
            {loading && (
                <div style={{ marginTop: "20px" }}>
                    <CircularProgress />
                </div>
            )}

            {/* 🔹 Empty State */}
            {!loading && meetings.length === 0 && (
                <p>No meeting history found.</p>
            )}

            {/* 🔹 History List */}
            {!loading && meetings.length > 0 && meetings.map((meeting) => (
                <Card key={meeting._id || meeting.meetingCode} style={{ marginTop: "15px" }}>
                    <CardContent>

                        <Typography color="text.secondary">
                            Code: {meeting.meetingCode}
                        </Typography>

                        <Typography color="text.secondary">
                            Date: {formatDate(meeting.date)}
                        </Typography>

                    </CardContent>
                </Card>
            ))}

        </div>
    );
}