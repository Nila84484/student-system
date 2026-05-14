import { supabase } from "../config/supabase.js";

// ADD STUDENT
export const addStudent = async (req, res) => {
  const { name, email } = req.body;

  const { data, error } = await supabase
    .from("students")
    .insert([{ name, email }]);

  if (error) return res.status(400).json(error);

  res.json(data);
};

// GET STUDENTS


export const getStudents = async (req, res) => {
  const { data, error } = await supabase
    .from("students")
    .select("*");

  if (error) {
    return res.status(400).json({ error });
  }

  res.json(data);
};

// DELETE STUDENT
export const deleteStudent = async (req, res) => {
  const { id } = req.params;

  const { data, error } = await supabase
    .from("students")
    .delete()
    .eq("id", id);

  if (error) return res.status(400).json(error);

  res.json({ message: "Deleted", data });
};

// UPDATE STUDENTS

export const updateStudent = async (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;

  const { data, error } = await supabase
    .from("students")
    .update({ name, email })
    .eq("id", id)
    .select();

  if (error) return res.status(400).json(error);

  res.json(data);
};