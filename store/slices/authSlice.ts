import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = process.env.NEXT_PUBLIC_API_URL + '/auth';

export const login = createAsyncThunk('auth/login', async ({ email, password }: { email: string, password: string }) => {
    const res = await axios.post(`${API}/login`, { email, password });
    return res.data;
});

const authSlice = createSlice({
    name: 'auth',
    initialState: { user: null, loading: false, error: "" },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (state) => {
                state.loading = true;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
            })
            .addCase(login.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message as string;
            });
    },
});

export default authSlice.reducer;
