import Intern from "../models/Intern.js";

export const createIntern = async (req, res) => {
  try {
    const { name, email, college, role, skills, status } = req.body;

    if (!name || !email || !college || !role) {
      return res.status(400).json({
        message: "Name, email, college and role are required",
      });
    }

    const intern = await Intern.create({
      name,
      email,
      college,
      role,
      skills: skills
        ? skills.split(",").map((skill) => skill.trim()).filter(Boolean)
        : [],
      status,
      createdBy: req.user._id,
    });

    res.status(201).json(intern);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create intern",
      error: error.message,
    });
  }
};

export const getInterns = async (req, res) => {
  try {
    const interns = await Intern.find({ createdBy: req.user._id }).sort({
      createdAt: -1,
    });

    res.status(200).json(interns);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch interns",
    });
  }
};

export const deleteIntern = async (req, res) => {
  try {
    const intern = await Intern.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.user._id,
    });

    if (!intern) {
      return res.status(404).json({
        message: "Intern not found",
      });
    }

    res.status(200).json({
      message: "Intern deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete intern",
    });
  }
};