import { supabase } from './supabaseClient';

export const getPlayerProfile = async (playerId) => {
  const { data, error } = await supabase
    .from('players')
    .select('*')
    .eq('id', playerId)
    .single();
  return { data, error };
};

export const fetchPlayerScores = async (playerId) => {
  const { data, error } = await supabase
    .from('scores')
    .select('*')
    .eq('player_id', playerId)
    .order('round', { ascending: true });
  return { data, error };
};

export const createScoreEntry = async (score) => {
  const { data, error } = await supabase
    .from('scores')
    .insert(score)
    .select();
  return { data, error };
};

export const fetchPlayers = async () => {
  const { data, error } = await supabase
    .from('players')
    .select('*')
    .order('name', { ascending: true });
  return { data, error };
};

export const fetchHistory = async () => {
  const { data, error } = await supabase
    .from('history')
    .select('*')
    .order('year', { ascending: false });
  return { data, error };
};
