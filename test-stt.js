// test-stt.js
const { SpeechClient } = require("@google-cloud/speech");
const { Storage } = require("@google-cloud/storage");
const fs = require("fs");
const path = require("path");

// 환경 변수 로드
require("dotenv").config();

async function testSTT() {
  try {
    console.log("🎤 STT 기능 테스트 시작...");

    // Speech-to-Text 클라이언트 생성
    const speechClient = new SpeechClient({
      projectId: process.env.EXPO_PUBLIC_GOOGLE_CLOUD_PROJECT_ID,
      keyFilename: process.env.EXPO_PUBLIC_GOOGLE_CLOUD_SERVICE_ACCOUNT_KEY,
    });

    // Storage 클라이언트 생성
    const storageClient = new Storage({
      projectId: process.env.EXPO_PUBLIC_GOOGLE_CLOUD_PROJECT_ID,
      keyFilename: process.env.EXPO_PUBLIC_GOOGLE_CLOUD_SERVICE_ACCOUNT_KEY,
    });

    // 테스트 오디오 파일 경로
    const audioFilePath = path.join(__dirname, "src", "assets", "hello.wav");

    // 오디오 파일 존재 확인
    if (!fs.existsSync(audioFilePath)) {
      throw new Error("테스트 오디오 파일을 찾을 수 없습니다.");
    }

    console.log("�� 오디오 파일 경로:", audioFilePath);
    console.log("📊 파일 크기:", fs.statSync(audioFilePath).size, "bytes");

    // 오디오 파일을 Google Cloud Storage에 업로드
    const bucketName = `${process.env.EXPO_PUBLIC_GOOGLE_CLOUD_PROJECT_ID}-audio-files`;
    const fileName = `test_audio_${Date.now()}.wav`;

    console.log("☁️ Cloud Storage에 업로드 중...");

    const bucket = storageClient.bucket(bucketName);

    // bucket.upload() 메서드 사용
    const [file] = await bucket.upload(audioFilePath, {
      destination: fileName,
      metadata: {
        contentType: "audio/wav",
      },
    });

    const gcsUri = `gs://${bucketName}/${fileName}`;
    console.log("✅ 업로드 완료:", gcsUri);

    // STT 요청 설정
    const request = {
      audio: {
        uri: gcsUri,
      },
      config: {
        encoding: "LINEAR16",
        sampleRateHertz: 48000,
        languageCode: "ko-KR",
        alternativeLanguageCodes: ["en-US"],
        enableAutomaticPunctuation: true,
        enableWordTimeOffsets: false,
        model: "latest_long",
        useEnhanced: true,
      },
    };

    console.log(" STT API 호출 중...");

    // STT API 호출
    const [response] = await speechClient.recognize(request);

    if (response.results && response.results.length > 0) {
      const transcription = response.results[0].alternatives[0].transcript;
      const confidence = response.results[0].alternatives[0].confidence;

      console.log(" STT 결과:");
      console.log("📝 인식된 텍스트:", transcription);
      console.log(" 신뢰도:", (confidence * 100).toFixed(2) + "%");

      // 파일 정리
      await file.delete();
      console.log("🧹 테스트 파일 정리 완료");
    } else {
      console.log("❌ 음성 인식 결과가 없습니다.");
    }
  } catch (error) {
    console.error("❌ STT 테스트 실패:", error.message);
    console.error("상세 오류:", error);
  }
}

testSTT();
