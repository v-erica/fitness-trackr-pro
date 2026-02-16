import { useState } from "react";
import { deleteSet } from "../api/sets";
import { useAuth } from "../auth/AuthContext";

export default function SetList({ routine, syncRoutine }) {
  const { token } = useAuth();
  const [error, setError] = useState(null);

  const tryDeleteSet = async (setId) => {
    setError(null);
    try {
      await deleteSet(token, setId);
      syncRoutine();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <>
      <h3>Sets</h3>
      {(!routine?.sets || routine.sets.length === 0) && (
        <p>This routine doesn&apos;t have any sets. Add one?</p>
      )}
      {routine?.sets && routine.sets.length > 0 && (
        <ul>
          {routine?.sets?.map((set) => (
            <li key={set.id}>
              <p>
                {set.name} x {set.count}
              </p>
              {token && (
                <button onClick={() => tryDeleteSet(set.id)}>Delete</button>
              )}
            </li>
          ))}
        </ul>
      )}
      {error && <p role="alert">{error}</p>}
    </>
  );
}
