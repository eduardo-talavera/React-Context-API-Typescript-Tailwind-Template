import { type UIAction } from "@/types/ui";

export interface UIState {
  showSideMenu: boolean;
}

export const uiReducer = (state: UIState, action: UIAction): UIState => {
  switch (action.type) {
    case 'OPEN_SIDE_MENU':
      return { showSideMenu: true };

    case 'CLOSE_SIDE_MENU':
      return { showSideMenu: false };

    default:
      return state;
  }
}