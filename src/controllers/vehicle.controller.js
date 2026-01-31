
import { supabase } from "../config/supabase.js";

export const createVehicle = async (req, res) => {
  const { name, registration_number, allowed_passengers, rate_per_km, owner_id } = req.body;

  const { data, error } = await supabase.from("vehicles").insert([{
    name,
    registration_number,
    allowed_passengers,
    rate_per_km,
    owner_id
  }]);

  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json({ message: "Vehicle created", data });
};

export const assignDriver = async (req, res) => {
  const { driver_id } = req.body;
  const { id } = req.params;

  const { data, error } = await supabase
    .from("vehicles")
    .update({ driver_id })
    .eq("id", id);

  if (error) return res.status(400).json({ error: error.message });
  res.json({ message: "Driver assigned", data });
};

export const getVehicle = async (req, res) => {
  const { id } = req.params;

  const { data, error } = await supabase
    .from("vehicles")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return res.status(404).json({ error: error.message });
  res.json(data);
};
