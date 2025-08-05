import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = process.env.NEXT_PUBLIC_API_URL + '/appointments';

export const fetchAppointments = createAsyncThunk('appointments/fetchAll', async ({ token, params }: { token: string, params?: URLSearchParams }) => {
    const res = await axios.get(`${API}?${params?.toString() || ''}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
});

const appointmentsSlice = createSlice({
    name: 'appointments',
    initialState: { appointments: [], loading: false, error: "" },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchAppointments.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchAppointments.fulfilled, (state, action) => {
                state.loading = false;
                state.appointments = action.payload;
            })
            .addCase(fetchAppointments.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message as string;
            });
    },
});

export default appointmentsSlice.reducer;
