// hooks/SocketHandler.js
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { BleManager } from "react-native-ble-plx";
import io from "socket.io-client";
import { Alert, View } from "react-native"; // 🔹 REMOVI Text, Platform
import { useBluetooth } from "../contexts/BluetoothContext";

// 🔹 Inicializar manager apenas se BLE estiver disponível
let manager = null;
try {
  manager = new BleManager();
} catch (error) {
  console.warn("[BLE] BleManager não disponível:", error);
}

const socket = io("http://10.10.10.23:8998");

export default function SocketHandler() {
  const { setBtStatus, setConnectedDevice, connectedDevice } = useBluetooth();
  const [user, setUser] = useState(null);

  // ==============================
  // 🔹 Verifica se BLE está disponível
  // ==============================
  const isBLEAvailable = () => {
    if (!manager) {
      console.warn("[BLE] BleManager não está disponível");
      setBtStatus("erro");
      return false;
    }
    return true;
  };

  // ==============================
  // 🔹 Conecta ao ESP32 via BLE (COM TRY/CATCH)
  // ==============================
  const connectToESP32 = async () => {
    if (!isBLEAvailable()) return null;

    setBtStatus("conectando");
    
    try {
      const state = await manager.state();
      if (state !== "PoweredOn") {
        console.warn("[BLE] Bluetooth não está ativo. Estado:", state);
        setBtStatus("desconectado");
        return null;
      }

      console.log("[BLE] Procurando ESP32...");

      return new Promise((resolve) => { // 🔹 REMOVIDO reject
        const scanTimeout = setTimeout(() => {
          manager.stopDeviceScan();
          console.log("[BLE] Tempo esgotado - ESP32 não encontrado");
          setBtStatus("desconectado");
          resolve(null);
        }, 10000);

        manager.startDeviceScan(null, null, async (error, scannedDevice) => {
          if (error) {
            clearTimeout(scanTimeout);
            console.warn("[BLE] Erro no scan:", error);
            setBtStatus("erro");
            resolve(null);
            return;
          }

          if (scannedDevice?.name?.includes("ESP32") || scannedDevice?.localName?.includes("ESP32")) {
            console.log("[BLE] Encontrado:", scannedDevice.name || scannedDevice.localName);
            manager.stopDeviceScan();
            clearTimeout(scanTimeout);

            try {
              const device = await scannedDevice.connect();
              await device.discoverAllServicesAndCharacteristics();
              
              setConnectedDevice(device);
              setBtStatus("conectado");
              console.log("[BLE] ✅ Conectado ao ESP32");

              resolve(device);
            } catch (err) {
              console.error("[BLE] Erro na conexão:", err);
              setBtStatus("erro");
              resolve(null);
            }
          }
        });
      });
    } catch (error) {
      console.error("[BLE] Erro na inicialização:", error);
      setBtStatus("erro");
      return null;
    }
  };

  // ==============================
  // 🔹 Envia comando para ESP32 (COM FALHA GRACIOSA)
  // ==============================
  const sendCommandToESP32 = async (compartimento, medicamentoNome) => {
    if (!isBLEAvailable() || !connectedDevice) {
      console.log("[BLE] BLE não disponível - mostrando apenas alerta");
      return false;
    }

    try {
      let device = connectedDevice;
      
      if (!device || !device.isConnected()) {
        console.log("[BLE] Dispositivo desconectado. Tentando reconectar...");
        device = await connectToESP32();
        if (!device) {
          console.warn("[BLE] Não foi possível conectar ao ESP32");
          return false;
        }
      }

      const serviceUUID = "4fafc201-1fb5-459e-8fcc-c5c9c331914b";
      const characteristicUUID = "beb5483e-36e1-4688-b7f5-ea07361b26a8";

      const command = `LED_${compartimento}:${medicamentoNome}`;
      const encodedData = Buffer.from(command).toString("base64");

      await manager.writeCharacteristicWithResponseForDevice(
        device.id,
        serviceUUID,
        characteristicUUID,
        encodedData
      );

      console.log(`[BLE] 💡 Comando enviado: ${command}`);
      return true;
    } catch (error) {
      console.error("[BLE] ❌ Erro ao enviar comando:", error);
      setBtStatus("erro");
      return false;
    }
  };

  // ==============================
  // 🔹 Configura Socket.IO
  // ==============================
  useEffect(() => {
    const setupSocket = async () => {
      try {
        const storedUser = await AsyncStorage.getItem("user");
        if (!storedUser) return;

        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);

        socket.emit("registrar_usuario", parsedUser.id);
        console.log("[Socket] ✅ Usuário registrado:", parsedUser.id);
      } catch (error) {
        console.error("[Socket] Erro no setup:", error);
      }
    };

    socket.on("connect", () => {
      console.log("[Socket] ✅ Conectado ao servidor");
      setupSocket();
    });

    socket.on("disconnect", () => {
      console.log("[Socket] 🔌 Desconectado do servidor");
    });

    socket.on("disparar_alarme", async (payloadString) => {
      console.log("[⏰ Alarme recebido do servidor]:", payloadString);

      try {
        const [nome, hora, compartimento, tipo, quantidade] = payloadString.split(",");
        const mensagemAlerta = `${nome} - ${quantidade} ${tipo} (${hora})`;

        Alert.alert("Hora do medicamento!", mensagemAlerta, [
          {
            text: "OK",
            onPress: async () => {
              try {
                await sendCommandToESP32(compartimento, nome);
                console.log(`[APP] ✅ Alarme processado - Compartimento ${compartimento}: ${nome}`);
              } catch (error) {
                console.log(`[APP] ⚠️ Alarme mostrado, mas ESP32 não conectado`);
              }
            }
          }
        ]);

      } catch (error) {
        console.error("[APP] ❌ Erro ao processar alarme:", error);
      }
    });

    if (isBLEAvailable()) {
      connectToESP32();
    }

    return () => {
      console.log("[Socket] 🔌 Limpando recursos...");
      socket.disconnect();
      
      if (connectedDevice?.isConnected?.()) {
        connectedDevice.cancelConnection?.();
      }
    };
  }, []);

  // 🔹 CORREÇÃO: Retorna um View vazio em vez de null
  return <View style={{ display: 'none' }} />;
}