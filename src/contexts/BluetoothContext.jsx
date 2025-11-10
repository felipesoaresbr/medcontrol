// contexts/BluetoothContext.js
import React, { createContext, useContext, useState } from "react";

const BluetoothContext = createContext();

export const BluetoothProvider = ({ children }) => {
  const [btStatus, setBtStatus] = useState("desconectado"); // 'conectado' | 'conectando' | 'desconectado' | 'erro'
  const [connectedDevice, setConnectedDevice] = useState(null);

  return (
    <BluetoothContext.Provider value={{ 
      btStatus, 
      setBtStatus, 
      connectedDevice, 
      setConnectedDevice 
    }}>
      {children}
    </BluetoothContext.Provider>
  );
};

// 🔹 ADICIONAR VALOR PADRÃO para evitar undefined
export const useBluetooth = () => {
  const context = useContext(BluetoothContext);
  if (!context) {
    console.warn("useBluetooth usado fora do BluetoothProvider");
    return { 
      btStatus: "desconectado", 
      setBtStatus: () => {},
      connectedDevice: null,
      setConnectedDevice: () => {}
    };
  }
  return context;
};