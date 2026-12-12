/**
 * Holds a deep link that arrived while signed out: { workId: string | null }.
 * After login succeeds, navigate to BookDetails with it and clear it.
 * 
 */
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type PendingLinkState = {
    workId: string | null;
};

const initialState: PendingLinkState = {
    workId: null,
};

const pendingLinkSlice = createSlice({
    name: 'pendingLink',
    initialState,
    reducers: {
        setPendingWorkId(state, action: PayloadAction<string>) {
            state.workId = action.payload;
        },
        clearPendingLink(state) {
            state.workId = null;
        },
    },
});

export const { setPendingWorkId, clearPendingLink } = pendingLinkSlice.actions;
export const pendingLinkReducer = pendingLinkSlice.reducer;
