import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = process.env.NEXT_PUBLIC_API_URL + '/services';

export const fetchServices: any = createAsyncThunk('services/fetchAll', async (token: string) => {
    const res = await axios.get(`${API}`, {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
    });
    return res.data;
});

export const fetchSingleService = createAsyncThunk('services/fetchOne', async ({ id, token }: { id: string, token: string }) => {
    const res = await axios.get(`${API}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
    });
    return res.data;
});

const servicesSlice = createSlice({
    name: 'services',
    initialState: { services: [], service: null, loading: false, error: "" },
    reducers: {
        setServices: (state, action) => {
            state.services = action.payload
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchServices.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchServices.fulfilled, (state, action) => {
                state.loading = false;
                state.services = action.payload;
            })
            .addCase(fetchServices.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message as string;
            })
            .addCase(fetchSingleService.fulfilled, (state, action) => {
                state.service = action.payload;
            });
    },
});
export const { setServices } = servicesSlice.actions
export default servicesSlice.reducer;