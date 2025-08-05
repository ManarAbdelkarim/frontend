import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = process.env.NEXT_PUBLIC_API_URL + '/staff';

export const fetchStaff = createAsyncThunk('staff/fetchAll', async ({ token, params }: { token: string, params?: URLSearchParams }) => {
    const res = await axios.get(`${API}?${params?.toString() || ''}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
});

const staffSlice = createSlice({
    name: 'staff',
    initialState: { staff: [], loading: false, error: "" },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchStaff.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchStaff.fulfilled, (state, action) => {
                state.loading = false;
                state.staff = action.payload;
            })
            .addCase(fetchStaff.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message as string;
            });
    },
});

export default staffSlice.reducer;
