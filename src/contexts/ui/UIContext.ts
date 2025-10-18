import type { UIState } from '@/reducers/uiReducer';
import type { UIAction } from '@/types/ui';
import { createContext } from 'react';


export interface UIContextProps extends UIState {
  dispatch: React.Dispatch<UIAction>;
  openSideMenu: () => void;
  closeSideMenu: () => void;
}

export const UIContext = createContext<UIContextProps | undefined>(undefined);