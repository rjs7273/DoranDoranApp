// test-google-cloud.js
const { SpeechClient } = require('@google-cloud/speech');
const { Storage } = require('@google-cloud/storage');

// 환경 변수 로드
require('dotenv').config();

async function testGoogleCloud() {
  try {
    console.log('Google Cloud 설정 테스트 시작...');
    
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

    console.log('✅ Google Cloud 클라이언트 생성 성공');
    console.log('✅ 프로젝트 ID:', process.env.EXPO_PUBLIC_GOOGLE_CLOUD_PROJECT_ID);
    
  } catch (error) {
    console.error('❌ Google Cloud 설정 오류:', error.message);
  }
}

testGoogleCloud();