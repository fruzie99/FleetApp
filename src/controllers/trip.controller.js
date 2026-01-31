
import { supabase } from "../config/supabase.js";

export const createTrip = async (req, res) => {
  const { customer_id, vehicle_id, distance_km, passengers } = req.body;

  const { data: vehicle } = await supabase
    .from("vehicles")
    .select("*")
    .eq("id", vehicle_id)
    .single();

  if (!vehicle || !vehicle.isAvailable) {
    return res.status(400).json({ message: "Vehicle not available" });
  }

  if (passengers > vehicle.allowed_passengers) {
    return res.status(400).json({ message: "Passenger limit exceeded" });
  }

  await supabase.from("vehicles").update({ isAvailable: false }).eq("id", vehicle_id);

  const { data, error } = await supabase.from("trips").insert([{
    customer_id,
    vehicle_id,
    distance_km,
    passengers
  }]);

  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json({ message: "Trip created", data });
};

export const updateTrip = async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase.from("trips").update(req.body).eq("id", id);
  if (error) return res.status(400).json({ error: error.message });
  res.json({ message: "Trip updated", data });
};

export const endTrip = async (req, res) => {
  const { id } = req.params;

  const { data: trip } = await supabase.from("trips").select("*").eq("id", id).single();
  const { data: vehicle } = await supabase.from("vehicles").select("*").eq("id", trip.vehicle_id).single();

  const cost = trip.distance_km * vehicle.rate_per_km;

  await supabase.from("trips").update({ isCompleted: true, tripCost: cost }).eq("id", id);
  await supabase.from("vehicles").update({ isAvailable: true }).eq("id", vehicle.id);

  res.json({ message: "Trip ended", tripCost: cost });
};

export const getTrip = async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase.from("trips").select("*").eq("id", id).single();
  if (error) return res.status(404).json({ error: error.message });
  res.json(data);
};

export const deleteTrip = async (req, res) => {
  const { id } = req.params;
  const { error } = await supabase.from("trips").delete().eq("id", id);
  if (error) return res.status(400).json({ error: error.message });
  res.json({ message: "Trip deleted" });
};
