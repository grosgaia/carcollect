import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Button, TouchableOpacity } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function ScannerScreen({ navigation }) {
  const [permission, requestPermission] = useCameraPermissions();

  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  const handleSimulateScan = () => {
    // Simulate a scan result after a brief delay
    const mockScannedCar = {
      id: Date.now().toString(),
      name: 'Scanned Mystery Car',
      brand: 'Matchbox',
      year: 2024,
      isRare: Math.random() > 0.5, // 50% chance of being rare for fun
    };

    // Navigate back to Home and pass the new car data
    navigation.navigate({
      name: 'Home',
      params: { newCar: mockScannedCar },
      merge: true,
    });
  };

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing="back">
        <View style={styles.overlay}>
          <View style={styles.scanFrame} />
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button} onPress={handleSimulateScan}>
              <Text style={styles.text}>Scan Car (Simulate)</Text>
            </TouchableOpacity>
          </View>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 50,
  },
  scanFrame: {
    width: 250,
    height: 350,
    borderWidth: 2,
    borderColor: '#ffd700',
    backgroundColor: 'transparent',
    marginTop: 50,
  },
  buttonContainer: {
    flexDirection: 'row',
    backgroundColor: 'transparent',
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#ffd700',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
});
