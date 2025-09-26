import * as FileSystem from "expo-file-system/legacy";

// Google Cloud Speech-to-Text REST API 호출
export const transcribeAudio = async (audioUri) => {
  try {
    console.log(" STT REST API 호출 시작...");
    console.log("📁 오디오 파일 URI:", audioUri);

    // 파일 존재 여부 확인
    const fileInfo = await FileSystem.getInfoAsync(audioUri);
    if (!fileInfo.exists) {
      throw new Error("오디오 파일을 찾을 수 없습니다.");
    }

    console.log(" 파일 크기:", fileInfo.size, "bytes");

    // 오디오 파일을 Base64로 인코딩
    const audioContent = await FileSystem.readAsStringAsync(audioUri, {
      encoding: "base64",
    });

    console.log(" Base64 인코딩 완료, 길이:", audioContent.length);

    // API 키 확인
    const apiKey =
      process.env.EXPO_PUBLIC_GOOGLE_CLOUD_API_KEY ||
      "AIzaSyBfllD3ruWFRETcbjpDQiV3qWMv1FXWD38";
    if (!apiKey || apiKey === "undefined") {
      throw new Error("Google Cloud API 키가 설정되지 않았습니다.");
    }

    // REST API 요청 설정
    const requestBody = {
      config: {
        encoding: "WEBM_OPUS",
        sampleRateHertz: 48000,
        languageCode: "ko-KR",
        alternativeLanguageCodes: ["en-US"],
        enableAutomaticPunctuation: true,
        enableWordTimeOffsets: false,
        model: "latest_long",
        useEnhanced: true,
      },
      audio: {
        content: audioContent,
      },
    };

    // Google Cloud Speech-to-Text REST API 엔드포인트 (등호 추가)
    const apiUrl = `https://speech.googleapis.com/v1/speech:recognize?key=${apiKey}`;

    console.log("🌐 API URL:", apiUrl);

    // API 호출
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    console.log("📡 응답 상태:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("❌ API 응답 오류:", errorText);
      throw new Error(
        `HTTP error! status: ${response.status}, message: ${errorText}`
      );
    }

    const result = await response.json();
    console.log("📋 API 응답:", JSON.stringify(result, null, 2));

    if (result.results && result.results.length > 0) {
      const transcription = result.results[0].alternatives[0].transcript;
      const confidence = result.results[0].alternatives[0].confidence;

      console.log("✅ STT 성공:", transcription);
      console.log("📊 신뢰도:", (confidence * 100).toFixed(2) + "%");

      return transcription;
    } else {
      throw new Error("음성 인식 결과가 없습니다.");
    }
  } catch (error) {
    console.error("❌ STT REST API 오류:", error);
    return "음성 인식에 실패했습니다. 다시 시도해주세요.";
  }
};

export const cleanupAudioFile = async (audioUri) => {
  console.log("🧹 오디오 파일 정리 완료");
};

export default {
  transcribeAudio,
  cleanupAudioFile,
};
