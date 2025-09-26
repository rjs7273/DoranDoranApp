import * as FileSystem from "expo-file-system/legacy";

// Google Cloud Text-to-Speech API 호출
export const convertTextToSpeech = async (text, options = {}) => {
  try {
    console.log("🔊 TTS API 호출 시작...");
    console.log("📝 텍스트:", text);

    // API 키 확인
    const apiKey = process.env.EXPO_PUBLIC_GOOGLE_CLOUD_API_KEY;
    if (!apiKey) {
      throw new Error("Google Cloud API 키가 설정되지 않았습니다.");
    }

    // TTS API 요청 설정
    const requestBody = {
      input: {
        text: text,
      },
      voice: {
        languageCode: "ko-KR",
        name: "ko-KR-Wavenet-A", // 한국어 여성 음성
        ssmlGender: "FEMALE",
      },
      audioConfig: {
        audioEncoding: "MP3",
        speakingRate: 0.8, // 시니어를 위해 조금 느리게
        pitch: 0.0,
        volumeGainDb: 0.0,
        ...options,
      },
    };

    // Google Cloud Text-to-Speech API 엔드포인트
    const apiUrl = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;

    console.log("🌐 TTS API URL:", apiUrl);

    // API 호출
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    console.log("📡 TTS 응답 상태:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("❌ TTS API 응답 오류:", errorText);
      throw new Error(
        `TTS HTTP error! status: ${response.status}, message: ${errorText}`
      );
    }

    const result = await response.json();
    // console.log("📋 TTS API 응답:", JSON.stringify(result, null, 2));

    if (result.audioContent) {
      // Base64 오디오 데이터를 파일로 저장
      const audioUri = await saveAudioToFile(result.audioContent);
      console.log("✅ TTS 성공, 오디오 파일:", audioUri);
      return audioUri;
    } else {
      throw new Error("TTS API 응답에 오디오 데이터가 없습니다.");
    }
  } catch (error) {
    console.error("❌ TTS API 오류:", error);
    throw error;
  }
};

// Base64 오디오 데이터를 파일로 저장
const saveAudioToFile = async (audioContent) => {
  try {
    const fileName = `tts_${Date.now()}.mp3`;
    const fileUri = `${FileSystem.documentDirectory}${fileName}`;

    await FileSystem.writeAsStringAsync(fileUri, audioContent, {
      encoding: FileSystem.EncodingType.Base64,
    });

    console.log("💾 오디오 파일 저장 완료:", fileUri);
    return fileUri;
  } catch (error) {
    console.error("❌ 오디오 파일 저장 실패:", error);
    throw error;
  }
};

export default {
  convertTextToSpeech,
};
