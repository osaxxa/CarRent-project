import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import { carsModel, usersModel, paymentModel, myDB } from './SchemaModel.js';

const myApp = express();
const PORT = 3003;

myApp.use(express.json());
myApp.use(cors());

myApp.get("/", async (req, res) => {
    try {
        const cars = await carsModel.find();
        res.json(cars);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error, please try again later" });
    }
});

myApp.get("/cars", async (req, res) => {
    try {
        const cars = await carsModel.find();
        res.json(cars);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error, please try again later" });
    }
});

myApp.get("/cars/:CID", async (req, res) => {
    try {
        const { CID } = req.params;
        const car = await carsModel.findOne({ CID: Number(CID) });

        if (car) {
            res.json(car);
        } else {
            res.status(404).json({ message: "Car not found" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error, please try again later" });
    }
});

myApp.post("/cars/add", async (req, res) => {
    try {
        const { CID, cName, category, price, imgUrl } = req.body;

        if (!CID || !cName || !category || !imgUrl) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        const newCar = await carsModel.create({
            CID: Number(CID),
            cName,
            category,
            price: price || 30,
            imgUrl
        });

        res.status(201).json(newCar);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error, please try again later" });
    }
});

myApp.post("/verify-user", async (req, res) => {
    try {
        const { email, phoneNumber } = req.body;

        if (!email || !phoneNumber) {
            return res.status(400).json({ message: "Email and phone number required." });
        }

        const user = await usersModel.findOne({ email, phoneNumber });
        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }

        res.status(200).json({ message: "User verified successfully." });
    } catch (error) {
        console.error("Verification error:", error);
        res.status(500).json({ message: "Server error." });
    }
});

myApp.delete("/car/:CID", async (req, res) => {
    try {
        const { CID } = req.params;
        const deletedCar = await carsModel.findOneAndDelete({ CID: Number(CID) });

        if (deletedCar) {
            res.status(200).json({ message: "Car deleted successfully", deletedCar });
        } else {
            res.status(404).json({ message: "Car not found" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error, please try again later" });
    }
});

myApp.put("/car/update/:CID", async (req, res) => {
    try {
        const { CID } = req.params;
        const updateData = req.body;

        if (!updateData || Object.keys(updateData).length === 0) {
            return res.status(400).json({ message: "No data provided to update" });
        }

        const updatedCar = await carsModel.findOneAndUpdate(
            { CID: Number(CID) },
            updateData,
            { new: true }
        );

        if (updatedCar) {
            res.status(200).json({ message: "Car updated successfully", updatedCar });
        } else {
            res.status(404).json({ message: "Car not found" });
        }
    } catch (error) {
        console.error("Error updating car:", error);
        res.status(500).json({ message: "Server error, please try again later" });
    }
});

myApp.post('/register', async (req, res) => {
    try {
        const { email, phoneNumber, password } = req.body;

        if (!email || !phoneNumber || !password) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        const existingUser = await usersModel.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ error: "User already exists with this email" });
        }

        const newUser = new usersModel({ email, phoneNumber, password });
        await newUser.save();

        res.status(201).json({ message: 'User registered successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error registering user' });
    }
});

myApp.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required.' });
        }

        const user = await usersModel.findOne({ email });
        if (!user || user.password !== password) {
            return res.status(400).json({ error: 'Invalid credentials.' });
        }

        const token = jwt.sign(
            { id: user._id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.status(200).json({
            token,
            user: {
                id: user._id,
                email: user.email,
                phoneNumber: user.phoneNumber,
            },
        });
    } catch (err) {
        console.error('Unexpected login error:', err);
        res.status(500).json({ error: 'Login failed due to server error.' });
    }
});

myApp.get("/users", async (req, res) => {
    try {
        const users = await usersModel.find();
        res.json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error, please try again later" });
    }
});

myApp.put("/users/change-password", async (req, res) => {
    try {
        const { email, newPassword } = req.body;

        if (!email || !newPassword) {
            return res.status(400).json({ message: "Email and new password are required." });
        }

        const updatedUser = await usersModel.findOneAndUpdate(
            { email },
            { password: newPassword },
            { new: true }
        );

        if (updatedUser) {
            res.status(200).json({ message: "Password updated successfully" });
        } else {
            res.status(404).json({ message: "User not found" });
        }
    } catch (error) {
        console.error("Error updating password:", error);
        res.status(500).json({ message: "Server error. Please try again later." });
    }
});

// POST: Save a payment
myApp.post("/payment", async (req, res) => {
    try {
        const {
            email,
            pickUpDate,
            dropOffDate,
            CardNumber,
            ExpirationDate,
            cardHolder,
            CVV,
            carName // ✅ include carName
        } = req.body;

        if (!email || !pickUpDate || !dropOffDate || !CardNumber || !ExpirationDate || !cardHolder || !CVV || !carName) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        const newPayment = await paymentModel.create({
            email,
            pickUpDate,
            dropOffDate,
            CardNumber,
            ExpirationDate,
            cardHolder,
            CVV,
            carName 
        });

        res.status(201).json({ message: "Payment recorded successfully", payment: newPayment });
    } catch (error) {
        console.error("Error handling payment:", error);
        res.status(500).json({ message: "Server error, please try again later" });
    }
});

// GET: All bookings
myApp.get("/payment", async (req, res) => {
    try {
        const bookings = await paymentModel.find();
        res.status(200).json(bookings);
    } catch (error) {
        console.error("Error fetching payments:", error);
        res.status(500).json({ message: "Server error, please try again later" });
    }
});

// GET: Bookings by email
myApp.get("/payment/:email", async (req, res) => {
    try {
        const { email } = req.params;
        const bookings = await paymentModel.find({ email });

        if (!bookings.length) {
            return res.status(404).json({ message: "No bookings found for this user" });
        }

        res.status(200).json(bookings);
    } catch (error) {
        console.error("Error fetching user bookings:", error);
        res.status(500).json({ message: "Server error, please try again later" });
    }
});

myApp.delete("/payment/:id", async (req, res) => {
  try {
    const deleted = await paymentModel.findByIdAndDelete(req.params.id);
    if (deleted) {
      res.status(200).json({ message: "Deleted successfully" });
    } else {
      res.status(404).json({ message: "Booking not found" });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


myApp.listen(PORT, () => {
    console.log(`You Are Connected`);
    console.log(`Your Server running on http://localhost:${PORT}`);
    console.log(`You are connected to ${myDB} database`);
});
