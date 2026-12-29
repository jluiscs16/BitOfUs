import { useState, useEffect } from "react";
import { supabase } from "../lib/supabaseClient";

function useProfile(user) {
  const [profile, setProfile] = useState(null);
  const [isProfileLoading, setIsProfileLoading] = useState(true);

  useEffect(() => {
    async function loadProfile() {
      if (!user) {
        setProfile(null);
        setIsProfileLoading(false);
        return;
      }

      setIsProfileLoading(true);

      const { data, error } = await supabase
        .from("profiles")
        .select("")
        .eq("id", user.id)
        .maybeSingle();

      if (error) {
        console.error(error);
        setIsProfileLoading(false);
        return;
      }

      if (data) {
        setProfile(data);
        setIsProfileLoading(false);
        return;
      }

      const { data: newProfile, error: insertError } = await supabase
        .from("profiles")
        .insert({ id: user.id })
        .select()
        .single();
      
      if (insertError) {
        console.error(insertError);
      } else {
        setProfile(newProfile)
      }

      setIsProfileLoading(false)
    }

    loadProfile();
  }, [user])

  return { profile, setProfile, isProfileLoading };
}

export default useProfile;
