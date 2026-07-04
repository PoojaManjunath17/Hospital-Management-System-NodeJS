import express from "express";

const router = express.Router();

const staffs = [
  {
    Id: "1",
    name: "Amit",
    role: "Admin",
    age: 35,
    phone: "9000000001"
  },
  {
    Id: "2",
    name: "Kavya",
    role: "HR",
    age: 30,
    phone: "9000000002"
  },
  {
    Id: "3",
    name: "Rohan",
    role: "Lab Technician",
    age: 29,
    phone: "9000000003"
  },
  {
    Id: "4",
    name: "Divya",
    role: "Admin",
    age: 32,
    phone: "9000000004"
  },
  {
    Id: "5",
    name: "Naveen",
    role: "HR",
    age: 31,
    phone: "9000000005"
  },
  {
    Id: "6",
    name: "Pooja",
    role: "Lab Technician",
    age: 27,
    phone: "9000000006"
  }
];

// Get all staff
router.get("/get-all", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Staff fetched successfully",
    data: staffs
  });
});

// Get staff by Id
router.get("/get-user-details/:Id", (req, res) => {
  const { Id } = req.params;

  const user = staffs.find((staff) => staff.Id === Id);

  if (user) {
    res.status(200).json({
      success: true,
      message: "Staff fetched successfully",
      data: user
    });
  } else {
    res.status(404).json({
      success: false,
      message: "Staff not found"
    });
  }
});

// Add staff
router.post("/add", (req, res) => {
  const newStaff = req.body;
  staffs.push(newStaff);

  res.status(201).json({
    success: true,
    message: "Staff added successfully",
    data: newStaff
  });
});

// Update staff
router.put("/update/:Id", (req, res) => {
  const { Id } = req.params;

  const index = staffs.findIndex((staff) => staff.Id === Id);

  if (index !== -1) {
    staffs[index] = {
      ...staffs[index],
      ...req.body
    };

    res.status(200).json({
      success: true,
      message: "Staff updated successfully",
      data: staffs[index]
    });
  } else {
    res.status(404).json({
      success: false,
      message: "Staff not found"
    });
  }
});

// Delete staff
router.delete("/delete/:Id", (req, res) => {
  const { Id } = req.params;

  const index = staffs.findIndex((staff) => staff.Id === Id);

  if (index !== -1) {
    const deletedStaff = staffs.splice(index, 1);

    res.status(200).json({
      success: true,
      message: "Staff deleted successfully",
      data: deletedStaff
    });
  } else {
    res.status(404).json({
      success: false,
      message: "Staff not found"
    });
  }
});

export default router;