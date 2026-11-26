/* Composant conteneur : gestion de l'état avec les hooks React
   (useState + useEffect). L'affichage est délégué à ProfileDisplay. */
import { useCallback, useEffect, useState } from "react";
import { fetchGithubProfile, GITHUB_USERNAME } from "../services/githubApi.js";
import ProfileDisplay from "./ProfileDisplay.jsx";

export default function GithubProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;

    setLoading(true);
    setError(null);

    fetchGithubProfile(GITHUB_USERNAME)
      .then((data) => {
        if (!ignore) setProfile(data);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [attempt]);

  const retry = useCallback(() => setAttempt((previous) => previous + 1), []);

  return (
    <ProfileDisplay
      loading={loading}
      error={error}
      profile={profile}
      onRetry={retry}
    />
  );
}
