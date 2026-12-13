/**
 * export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
 * export const useAppSelector = useSelector.withTypes<RootState>();
 *
 * Build on: Day 1
 */
import { useDispatch, useSelector } from 'react-redux';

import type { AppDispatch, RootState } from './index';

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
