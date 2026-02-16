import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { deleteActivity, getActivity } from "../api/activities";
import { useAuth } from "../auth/AuthContext";

export default function ActivityDetails() {
  const { token } = useAuth();
  const [error, setError] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();
  const [activity, setActivity] = useState(null);

  useEffect(() => {
    const syncActivity = async () => {
      try {
        const data = await getActivity(id);
        setActivity(data);
      } catch (e) {
        setError(e.message);
      }
    };

    syncActivity();
  }, [id]);

  const tryDelete = async () => {
    setError(null);

    try {
      await deleteActivity(token, activity.id);
      navigate("/activities");
    } catch (e) {
      setError(e.message);
    }
  };

  if (!activity && !error) return <p>Loading activity...</p>;

  return (
    <section>
      <h2>{activity?.name}</h2>
      <p>Creator: {activity?.creatorName}</p>
      <p>Description: {activity?.description}</p>
      {token && activity && <button onClick={tryDelete}>Delete</button>}
      {error && <p role="alert">{error}</p>}
    </section>
  );
}
