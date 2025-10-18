import { useReducer } from 'react';
import { UIContext } from './UIContext';
import { uiReducer, type UIState } from '../../reducers/uiReducer';


const initialState: UIState = { showSideMenu: false };

export const UiProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(uiReducer, initialState);

  const openSideMenu = () => {
    dispatch({ type: 'OPEN_SIDE_MENU' });
  }
  const closeSideMenu = () => {
    dispatch({ type: 'CLOSE_SIDE_MENU' });
  }

  return (
    <UIContext.Provider 
      value={{ 
        ...state, 
        dispatch,
        openSideMenu,
        closeSideMenu
      }}>
      {children}
    </UIContext.Provider>
  );
};
