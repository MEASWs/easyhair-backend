import mongoose from "mongoose";
// trim ลบช่องว่างข้างหน้า ข้างหลัง
// maxlength จำกัดความยาวตัวอักษร
// unique ไม่ให้ซ้ำกัน
// required จำเป็นต้องมีฟิลด์นี้
// timestamps เก็บเวลาสร้างและแก้ไขอัตโนมัติ
// type กำหนดชนิดข้อมูล
// enum กำหนดค่าที่รับได้
// default กำหนดค่าเริ่มต้น
// ref อ้างอิงไปยังโมเดลอื่น
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        maxlength: 50
    },
    password: {
        type: String,
        required: true,
        minlength: 8
    },
    phone: {
        type: String,
        required: true,
        trim: true,
        match: /^[0-9]{10}$/
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: /^\S+@\S+\.\S+$/
    },
    role: {
        type: String,
        enum: ["customer", "admin"],
        default: "customer"
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });


export default mongoose.model("User", userSchema);
