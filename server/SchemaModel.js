import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const myDB = 'CarRentDB';

mongoose.connect(`mongodb+srv://admin:admin123@cluster0./\/\/\/\.mongodb.net/${myDB}`)
    .then(() => console.log('MongoDB connection successful'))
    .catch((err) => console.error('MongoDB connection error:', err));

const carsSchema = mongoose.Schema({
    CID: { type: Number, required: true },
    cName: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true, default: 30 },
    imgUrl: { type: String, required: true },
}, { versionKey: false });

const usersSchema = mongoose.Schema({
    email: { type: String, required: true, unique: true },
    phoneNumber: { type: Number, required: true, unique: true },
    password: { type: String, required: true }, // plain text
});

const paymentSchema = mongoose.Schema({
    email: { type: String, required: true },
    carName: { type: String, required: true },
    pickUpDate: { type: Date, required: true },
    dropOffDate: { type: Date, required: true },
    CardNumber: { type: Number, required: true },
    ExpirationDate: { type: String, required: true },
    cardHolder: { type: String, required: true },
    CVV: { type: Number, required: true }
}, { versionKey: false });

const carsModel = mongoose.model('carscollections', carsSchema);
const usersModel = mongoose.model('userscollections', usersSchema);
const paymentModel = mongoose.model('paymentcollections', paymentSchema);

export { paymentModel, carsModel, usersModel, myDB };
