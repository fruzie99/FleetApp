
import { supabase } from "../config/supabase.js";

export const getAnalytics = async (req, res) => {
  const tables = ["users", "vehicles", "trips"];
  const results = {};

  for (const table of tables) {
    const { count } = await supabase.from(table).select("*", { count: "exact", head: true });
    results[table] = count;
  }

  res.json({
    totalUsers: results.users,
    totalVehicles: results.vehicles,
    totalTrips: results.trips
  });
};
