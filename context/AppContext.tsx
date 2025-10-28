import { IPData, SliderImage } from '@/types';
import React, { createContext, ReactNode, useContext, useState } from 'react';

interface AppContextType {
    ipData: IPData | null;
    setIpData: (data: IPData | null) => void;
    selectedImage: SliderImage | null;
    setSelectedImage: (image: SliderImage | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [ipData, setIpData] = useState<IPData | null>(null);
    const [selectedImage, setSelectedImage] = useState<SliderImage | null>(null);

    return (
        <AppContext.Provider
            value={{
                ipData,
                setIpData,
                selectedImage,
                setSelectedImage,
            }}
        >
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};



