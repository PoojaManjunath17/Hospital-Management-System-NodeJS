import express from "express";

const router = express.Router();

const patients = [
  {
    Id: "1",
    name: "Ramesh",
    age: 30,
    gender: "Male",
    disease: "Fever",
    doctor: "Dr. Rajesh Kumar"
  },
  {
    Id: "2",
    name: "Sita",
    age: 25,
    gender: "Female",
    disease: "Migraine",
    doctor: "Dr. Priya Sharma"
  },
  {
    Id: "3",
    name: "Kiran",
    age: 40,
    gender: "Male",
    disease: "Fracture",
    doctor: "Dr. Arun Reddy"
  },
  {
    Id: "4",
    name: "Lakshmi",
    age: 35,
    gender: "Female",
    disease: "Skin Allergy",
    doctor: "Dr. Sneha Patil"
  },
  {
    Id: "5",
    name: "Rahul",
    age: 28,
    gender: "Male",
    disease: "Ear Infection",
    doctor: "Dr. Vikram Singh"
  },
  {
    Id: "6",
    name: "Meena",
    age: 8,
    gender: "Female",
    disease: "Cold",
    doctor: "Dr. Anjali Rao"
  }
];

// Get all patients
router.get("/get-all", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Patients fetched successfully",
    data: patients
  });
});

// Get patient by Id
router.get("/get-user-details/:Id", (req, res) => {
  const { Id } = req.params;

  const user = patients.find((patient) => patient.Id === Id);

  if (user) {
    res.status(200).json({
      success: true,
      message: "Patient fetched successfully",
      data: user
    });
  } else {
    res.status(404).json({
      success: false,
      message: "Patient not found"
    });
  }
});

// Add patient
router.post("/add", (req, res) => {
  patients.push(req.body);

  res.status(201).json({
    success: true,
    message: "Patient added successfully",
    data: req.body
  });
});

// Update patient
router.put("/update/:Id", (req, res) => {
  const { Id } = req.params;

  const index = patients.findIndex((patient) => patient.Id === Id);

  if (index !== -1) {
    patients[index] = { ...patients[index], ...req.body };

    res.status(200).json({
      success: true,
      message: "Patient updated successfully",
      data: patients[index]
    });
  } else {
    res.status(404).json({
      success: false,
      message: "Patient not found"
    });
  }
});

// Delete patient
router.delete("/delete/:Id", (req, res) => {
  const { Id } = req.params;

  const index = patients.findIndex((patient) => patient.Id === Id);

  if (index !== -1) {
    const deleted = patients.splice(index, 1);

    res.status(200).json({
      success: true,
      message: "Patient deleted successfully",
      data: deleted
    });
  } else {
    res.status(404).json({
      success: false,
      message: "Patient not found"
    });
  }
});

export default router;