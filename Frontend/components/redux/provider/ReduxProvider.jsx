
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import Preloader from '@/components/elements/Preloader';
import { persistor, store } from '../store/store';


const ReduxProvider = ({ children }) => {
    return (
        <Provider store={store}>
            <PersistGate loading={<Preloader />} persistor={persistor}>
                {children}
            </PersistGate>
        </Provider>
    );
};

export default ReduxProvider;
