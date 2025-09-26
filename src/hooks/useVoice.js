import { useState, useEffect } from 'react';
import * as Speech from 'expo-speech';
import { Audio } from 'expo-av';
import { transcribeAudio, cleanupAudioFile } from '../services/sttService';

export const useVoice = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [recording, setRecording] = useState(null);
  const [sound, setSound] = useState(null);

  // 음성 인식 시작
  const startRecording = async () => {
    try {
      const permission = await Audio.requestPermissionsAsync();
      if (permission.status !== 'granted') {
        alert('마이크 권한이 필요합니다.');
        return;
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      
      setRecording(recording);
      setIsRecording(true);
    } catch (err) {
      console.error('녹음 시작 실패:', err);
    }
  };

  // 음성 인식 중지 및 STT 처리
  const stopRecording = async () => {
    if (!recording) return;

    setIsRecording(false);
    await recording.stopAndUnloadAsync();
    const uri = recording.getURI();
    setRecording(null);
    
    try {
      // STT API 호출
      const transcription = await transcribeAudio(uri);
      return transcription;
    } catch (error) {
      console.error('STT 처리 실패:', error);
      return "음성 인식에 실패했습니다.";
    }
  };

  // TTS (텍스트를 음성으로 변환)
  const speak = async (text, options = {}) => {
    try {
      await Speech.speak(text, {
        language: 'ko-KR',
        pitch: 1.0,
        rate: 0.8, // 시니어를 위해 조금 느리게
        ...options
      });
    } catch (err) {
      console.error('TTS 실패:', err);
    }
  };

  // 음성 재생
  const playSound = async (uri) => {
    try {
      if (sound) {
        await sound.unloadAsync();
      }

      const { sound: newSound } = await Audio.Sound.createAsync({ uri });
      setSound(newSound);
      setIsPlaying(true);

      await newSound.playAsync();
      
      newSound.setOnPlaybackStatusUpdate((status) => {
        if (status.didJustFinish) {
          setIsPlaying(false);
        }
      });
    } catch (err) {
      console.error('음성 재생 실패:', err);
    }
  };

  // 정리
  useEffect(() => {
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [sound]);

  return {
    isRecording,
    isPlaying,
    startRecording,
    stopRecording,
    speak,
    playSound,
  };
};