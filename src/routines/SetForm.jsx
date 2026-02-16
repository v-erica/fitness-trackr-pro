import { useState, useEffect } from "react";
import { createSet } from "../api/sets";
import { useAuth } from "../auth/AuthContext";
import { getActivities } from "../api/activities";

/** Form for a user to add a set (activity + count) to a routine. */
export default function SetForm({ routineId, syncRoutine }) {
  const { token } = useAuth();
  const [error, setError] = useState(null);
  const [activities, setActivities] = useState([]);

  const tryCreateSet = async (formData) => {
    setError(null);

    const activityId = formData.get("activityId");
    const count = formData.get("count");

    try {
      await createSet(token, { routineId, activityId, count: Number(count) });
      syncRoutine();
    } catch (e) {
      setError(e.message);
    }
  };

  const syncActivities = async () => {
    const data = await getActivities();
    setActivities(data);
  };

  useEffect(() => {
    syncActivities();
  }, []);

  return (
    <>
      <h2>Add a Set</h2>
      <form action={tryCreateSet}>
        <label>
          Activity
          <select name="activityId">
            {activities?.map((activity) => {
              return (
                <option key={activity.id} value={activity.id}>
                  {activity.name}
                </option>
              );
            })}
          </select>
        </label>
        <label>
          Count
          <input type="number" name="count" />
        </label>
        <button type="submit">Add Set</button>
      </form>
      {error && <p role="alert">{error}</p>}
    </>
  );
}
