import { useState, useEffect } from "react";
import * as Speech from "expo-speech";
import { Audio } from "expo-av";
import { transcribeAudio, cleanupAudioFile } from "../services/sttService";
import { convertTextToSpeech } from "../services/ttsService";

export const useVoice = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [recording, setRecording] = useState(null);
  const [sound, setSound] = useState(null);

  // 음성 인식 시작
  const startRecording = async () => {
    try {
      const permission = await Audio.requestPermissionsAsync();
      if (permission.status !== "granted") {
        alert("마이크 권한이 필요합니다.");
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
      console.error("녹음 시작 실패:", err);
    }
  };

  // 음성 인식 중지 (STT 처리 없이 URI만 반환)
  const stopRecording = async () => {
    if (!recording) return null;

    setIsRecording(false);
    await recording.stopAndUnloadAsync();
    const uri = recording.getURI();
    setRecording(null);

    return uri; // 오디오 파일 URI만 반환
  };

  // STT 처리 함수 (별도로 분리)
  const processRecording = async (audioUri) => {
    try {
      if (!audioUri) {
        throw new Error("오디오 파일이 없습니다.");
      }

      // STT API 호출
      const transcription = await transcribeAudio(audioUri);
      return transcription;
    } catch (error) {
      console.error("STT 처리 실패:", error);
      return "음성 인식에 실패했습니다.";
    }
  };

  // TTS (텍스트를 음성으로 변환) - Google Cloud TTS API 사용
  const speak = async (text, options = {}) => {
    try {
      // Google Cloud Text-to-Speech API 호출
      const audioData = await convertTextToSpeech(text, options);
      if (audioData) {
        await playSound(audioData);
      }
    } catch (err) {
      console.error("TTS 실패:", err);
      // Fallback to expo-speech
      try {
        await Speech.speak(text, {
          language: "ko-KR",
          pitch: 1.0,
          rate: 0.8,
          ...options,
        });
      } catch (fallbackErr) {
        console.error("Fallback TTS 실패:", fallbackErr);
      }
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
      console.error("음성 재생 실패:", err);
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
    processRecording,
    speak,
    playSound,
  };
};
