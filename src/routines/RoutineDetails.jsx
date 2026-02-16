import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { deleteRoutine, getRoutine } from "../api/routines";
import { useAuth } from "../auth/AuthContext";
import SetForm from "./SetForm";
import SetList from "./SetList";

export default function RoutineDetails() {
  const { token } = useAuth();
  const [error, setError] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();
  const [routine, setRoutine] = useState(null);

  const syncRoutine = async () => {
    try {
      const data = await getRoutine(id);
      if (!data) {
        setError("Failed to load routine");
        return;
      }
      setRoutine(data);
    } catch (e) {
      setError(e.message);
    }
  };

  useEffect(() => {
    syncRoutine();
  }, [id]);

  const tryDelete = async () => {
    setError(null);

    try {
      await deleteRoutine(token, routine.id);
      navigate("/routines");
    } catch (e) {
      setError(e.message);
    }
  };

  if (!routine && !error) return <p>Loading routine...</p>;

  return (
    <section>
      <h2>{routine?.name}</h2>
      <p>Creator: {routine?.creatorName}</p>
      <p>Goal: {routine?.goal}</p>
      {token && routine && (
        <button onClick={tryDelete}> Delete Routine </button>
      )}
      {error && <p role="alert">{error}</p>}
      <SetList routine={routine} syncRoutine={syncRoutine} />
      {token && <SetForm routineId={id} syncRoutine={syncRoutine} />}
    </section>
  );
}
