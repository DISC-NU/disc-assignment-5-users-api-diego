
import { supabase } from '../config/supabase';

export const getPublicImageUrl = (imageName: string): string => {
  const { data } = supabase.storage
    .from("disc-user-profile-pictures")
    .getPublicUrl(`product-images/${imageName}`);
  return data.publicUrl;
};

export const createImagePath = (imageName: string): string => {
  return `profile-images/${imageName}`;
}