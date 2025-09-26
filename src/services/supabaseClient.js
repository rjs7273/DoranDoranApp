import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// 사용자 관련 함수들
export const userService = {
  // 사용자 생성
  createUser: async (userData) => {
    const { data, error } = await supabase
      .from('users')
      .insert([userData])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // 사용자 조회
  getUser: async (phoneNumber) => {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('phone_number', phoneNumber)
      .single();
    
    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  // 사용자 정보 업데이트
  updateUser: async (userId, updates) => {
    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }
};

// 대화 관련 함수들
export const conversationService = {
  // 대화 저장
  saveConversation: async (conversationData) => {
    const { data, error } = await supabase
      .from('conversations')
      .insert([conversationData])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // 사용자 대화 히스토리 조회
  getConversations: async (userId, limit = 50) => {
    const { data, error } = await supabase
      .from('conversations')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);
    
    if (error) throw error;
    return data;
  }
};

// 페르소나 관련 함수들
export const personaService = {
  // 활성 페르소나 조회
  getActivePersonas: async () => {
    const { data, error } = await supabase
      .from('personas')
      .select('*')
      .eq('is_active', true)
      .order('id');
    
    if (error) throw error;
    return data;
  },

  // 페르소나 시스템 프롬프트 조회
  getPersonaPrompt: async (personaId) => {
    const { data, error } = await supabase
      .from('personas')
      .select('system_prompt')
      .eq('id', personaId)
      .single();
    
    if (error) throw error;
    return data?.system_prompt;
  }
};