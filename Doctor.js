import express from "express";

const router = express.Router();

const doctors = [
  {
    Id: "1",
    name: "Dr. Rajesh Kumar",
    specialization: "Cardiologist",
    age: 45,
    experience: 20,
    phone: "9876543210"
  },
  {
    Id: "2",
    name: "Dr. Priya Sharma",
    specialization: "Neurologist",
    age: 40,
    experience: 15,
    phone: "9876543211"
  },
  {
    Id: "3",
    name: "Dr. Arun Reddy",
    specialization: "Orthopedic",
    age: 42,
    experience: 17,
    phone: "9876543212"
  },
  {
    Id: "4",
    name: "Dr. Sneha Patil",
    specialization: "Dermatologist",
    age: 36,
    experience: 10,
    phone: "9876543213"
  },
  {
    Id: "5",
    name: "Dr. Vikram Singh",
    specialization: "ENT",
    age: 39,
    experience: 12,
    phone: "9876543214"
  },
  {
    Id: "6",
    name: "Dr. Anjali Rao",
    specialization: "Pediatrician",
    age: 38,
    experience: 14,
    phone: "9876543215"
  }
];

// Get all doctors
router.get("/get-all", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Doctors fetched successfully",
    data: doctors
  });
});

// Get doctor by Id
router.get("/get-user-details/:Id", (req, res) => {

  const { Id } = req.params;

  const user = doctors.find((doctor) => doctor.Id === Id);

  if (user) {
    res.status(200).json({
      success: true,
      message: "Doctor fetched successfully",
      data: user
    });
  } else {
    res.status(404).json({
      success: false,
      message: "Doctor not found"
    });
  }

});

// Add doctor
router.post("/add", (req, res) => {

  doctors.push(req.body);

  res.status(201).json({
    success: true,
    message: "Doctor added successfully",
    data: req.body
  });

});

// Update doctor
router.put("/update/:Id", (req, res) => {

  const { Id } = req.params;

  const index = doctors.findIndex((doctor) => doctor.Id === Id);

  if (index !== -1) {

    doctors[index] = {
      ...doctors[index],
      ...req.body
    };

    res.status(200).json({
      success: true,
      message: "Doctor updated successfully",
      data: doctors[index]
    });

  } else {

    res.status(404).json({
      success: false,
      message: "Doctor not found"
    });

  }

});

// Delete doctor
router.delete("/delete/:Id", (req, res) => {

  const { Id } = req.params;

  const index = doctors.findIndex((doctor) => doctor.Id === Id);

  if (index !== -1) {

    const deleted = doctors.splice(index, 1);

    res.status(200).json({
      success: true,
      message: "Doctor deleted successfully",
      data: deleted
    });

  } else {

    res.status(404).json({
      success: false,
      message: "Doctor not found"
    });

  }

});

export default router;