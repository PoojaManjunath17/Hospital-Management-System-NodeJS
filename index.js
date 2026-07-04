import express from "express";
import doctor from "./Doctor.js";
import patient from "./Patient.js";
import staff from "./staff.js";
import pharmacy from "./Pharmacy.js";

const app = express();

app.use(express.json());

app.use("/doctor", doctor);
app.use("/patient", patient);
app.use("/staff", staff);
app.use("/pharmacy", pharmacy);

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});